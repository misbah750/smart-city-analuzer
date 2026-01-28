import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useCreateIssue } from '@/hooks/useIssues';
import { uploadImages } from '@/lib/storage';
import { useAuth } from '@/contexts/AuthContext';
import { IssueCategory } from '@/types';
import { LOCATIONS } from '@/data/locations';
import {
  MapPin,
  Upload,
  X,
  Camera,
  FileText,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

const categories: { value: IssueCategory; label: string; description: string }[] = [
  { value: 'infrastructure', label: 'Infrastructure', description: 'Roads, sidewalks, bridges' },
  { value: 'sanitation', label: 'Sanitation', description: 'Garbage, waste, cleanliness' },
  { value: 'utilities', label: 'Utilities', description: 'Lights, water, power' },
  { value: 'public-safety', label: 'Public Safety', description: 'Graffiti, vandalism, hazards' },
];

const MAX_DESCRIPTION_LENGTH = 500;

export function ReportIssueForm() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<IssueCategory | ''>('');
  const [location, setLocation] = useState('');
  const [customLocation, setCustomLocation] = useState('');
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [uploadingImages, setUploadingImages] = useState(false);
  const { toast } = useToast();
  const { createIssue, loading: isSubmitting } = useCreateIssue();
  const { user, isAuthenticated } = useAuth();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newFiles = Array.from(files);
    
    if (imageFiles.length + newFiles.length > 4) {
      toast({
        title: 'Too many images',
        description: 'You can upload a maximum of 4 images',
        variant: 'destructive',
      });
      return;
    }

    // Store files
    setImageFiles((prev) => [...prev, ...newFiles]);

    // Create previews
    newFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviews((prev) => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImageFiles((prev) => prev.filter((_, i) => i !== index));
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      toast({ title: 'Error', description: 'Please enter a title', variant: 'destructive' });
      return;
    }
    if (!description.trim()) {
      toast({ title: 'Error', description: 'Please enter a description', variant: 'destructive' });
      return;
    }
    if (!category) {
      toast({ title: 'Error', description: 'Please select a category', variant: 'destructive' });
      return;
    }
    if (!location.trim() && location !== 'Other (Specify)') {
      toast({ title: 'Error', description: 'Please select a location', variant: 'destructive' });
      return;
    }
    if (location === 'Other (Specify)' && !customLocation.trim()) {
      toast({ title: 'Error', description: 'Please specify the location', variant: 'destructive' });
      return;
    }

    // Require login to submit
    if (!isAuthenticated || !user) {
      toast({
        title: 'Sign Up Required',
        description: 'Please sign up or log in to report issues. It\'s free and only takes a minute!',
        variant: 'destructive',
      });
      return;
    }

    try {
      setUploadingImages(true);
      
      // Upload images to Supabase Storage (use user ID or generate temp ID)
      let imageUrls: string[] = [];
      if (imageFiles.length > 0) {
        const userId = user?.id || `temp_${Date.now()}`;
        imageUrls = await uploadImages(imageFiles, userId);
      }

      // Get final location (use custom if "Other" selected)
      const finalLocation = location === 'Other (Specify)' 
        ? customLocation.trim() 
        : location;

      await createIssue({
        title: title.trim(),
        description: description.trim(),
        category: category as IssueCategory,
        location: finalLocation,
        images: imageUrls,
      });

      toast({
        title: 'Issue Reported!',
        description: 'Thank you for your civic contribution. You earned 50 points!',
      });

      // Reset form
      setTitle('');
      setDescription('');
      setCategory('');
      setLocation('');
      setCustomLocation('');
      setImageFiles([]);
      setImagePreviews([]);

      // Trigger a custom event to refresh the dashboard
      window.dispatchEvent(new CustomEvent('issueSubmitted'));
    } catch (error: any) {
      // If error suggests signup, show helpful message
      if (error.message?.includes('sign up') || error.message?.includes('log in')) {
        toast({
          title: 'Sign Up Required',
          description: error.message || 'Please sign up to report issues. It only takes a minute!',
          variant: 'destructive',
        });
      } else {
        toast({
          title: 'Error',
          description: error.message || 'Failed to report issue. Please try again.',
          variant: 'destructive',
        });
      }
    } finally {
      setUploadingImages(false);
    }
  };

  const isValid = title.trim() && description.trim() && category && 
    (location.trim() || (location === 'Other (Specify)' && customLocation.trim())) &&
    isAuthenticated; // Only allow submission if logged in

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h2 className="font-display text-xl font-semibold text-foreground mb-6">
        Report an Issue
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title */}
        <div className="space-y-2">
          <Label htmlFor="title" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Issue Title
          </Label>
          <Input
            id="title"
            placeholder="e.g., Large pothole on Main Street"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={100}
          />
          <p className="text-xs text-muted-foreground">{title.length}/100 characters</p>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            placeholder="Describe the issue in detail..."
            value={description}
            onChange={(e) => setDescription(e.target.value.slice(0, MAX_DESCRIPTION_LENGTH))}
            rows={4}
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Be specific about the problem</span>
            <span className={description.length >= MAX_DESCRIPTION_LENGTH ? 'text-destructive' : ''}>
              {description.length}/{MAX_DESCRIPTION_LENGTH}
            </span>
          </div>
        </div>

        {/* Sign Up Prompt (only if not logged in) */}
        {!isAuthenticated && (
          <div className="rounded-lg border border-primary/20 bg-primary/5 p-4 mb-4">
            <h3 className="font-semibold text-foreground mb-1">Please login to report issues</h3>
            <p className="text-sm text-muted-foreground mb-3">You need to be logged in to submit reports</p>
            <div className="flex gap-2">
              <Button asChild size="sm">
                <Link to="/login">Log in</Link>
              </Button>
              <Button asChild size="sm" variant="outline">
                <Link to="/signup">Sign up</Link>
              </Button>
            </div>
          </div>
        )}

        {/* Category */}
        <div className="space-y-2">
          <Label>Category</Label>
          <Select value={category} onValueChange={(v) => setCategory(v as IssueCategory)}>
            <SelectTrigger className="bg-card">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent className="bg-card">
              {categories.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>
                  <div>
                    <p className="font-medium">{cat.label}</p>
                    <p className="text-xs text-muted-foreground">{cat.description}</p>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Location */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            Location
          </Label>
          <Select value={location} onValueChange={setLocation}>
            <SelectTrigger className="bg-card">
              <SelectValue placeholder="Select a location" />
            </SelectTrigger>
            <SelectContent className="bg-card">
              {LOCATIONS.map((loc) => (
                <SelectItem key={loc} value={loc}>
                  {loc}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {location === 'Other (Specify)' && (
            <Input
              placeholder="Please specify the location"
              value={customLocation}
              onChange={(e) => setCustomLocation(e.target.value)}
              className="mt-2"
            />
          )}
          <p className="text-xs text-muted-foreground">
            Select a location from the dropdown
          </p>
        </div>

        {/* Photo Upload */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2">
            <Camera className="h-4 w-4" />
            Photos (Optional)
          </Label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {imagePreviews.map((img, index) => (
              <div key={index} className="relative aspect-square rounded-lg overflow-hidden border border-border">
                <img src={img} alt={`Upload ${index + 1}`} className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute top-1 right-1 flex h-6 w-6 items-center justify-center rounded-full bg-background/80 hover:bg-background"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
            {imagePreviews.length < 4 && (
              <label className="flex aspect-square cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/30 transition-colors hover:bg-muted/50">
                <div className="text-center">
                  <Upload className="mx-auto h-6 w-6 text-muted-foreground" />
                  <span className="mt-1 block text-xs text-muted-foreground">Add Photo</span>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            )}
          </div>
          <p className="text-xs text-muted-foreground">
            Upload up to 4 photos (stored in backend)
          </p>
        </div>

        {/* Submit */}
        <div className="flex flex-col gap-4 pt-4">
          <div className={`flex items-center gap-2 rounded-lg p-3 ${isValid ? 'bg-secondary/10' : 'bg-muted/50'}`}>
            {isValid ? (
              <>
                <CheckCircle2 className="h-5 w-5 text-secondary" />
                <span className="text-sm text-secondary">Ready to submit</span>
              </>
            ) : (
              <>
                <AlertCircle className="h-5 w-5 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Please fill all required fields</span>
              </>
            )}
          </div>

          <Button type="submit" className="w-full" disabled={!isValid || isSubmitting || uploadingImages}>
            {(isSubmitting || uploadingImages) ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {uploadingImages ? 'Uploading images...' : 'Submitting...'}
              </>
            ) : (
              'Submit Report'
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
