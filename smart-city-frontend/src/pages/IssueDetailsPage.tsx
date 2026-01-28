import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { StatusBadge } from '@/components/ui/status-badge';
import { CategoryBadge } from '@/components/ui/category-badge';
import { useIssue } from '@/hooks/useIssues';
import { useCreateComment } from '@/hooks/useComments';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/lib/supabaseClient';
import {
  MapPin,
  Clock,
  CheckCircle2,
  MessageSquare,
  Camera,
  ArrowLeft,
  ThumbsUp,
  Send,
  Share2,
} from 'lucide-react';
import { formatDistanceToNow, format } from 'date-fns';

export default function IssueDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [comment, setComment] = useState('');
  const [hasVerified, setHasVerified] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();
  const { issue, loading, error, refetch } = useIssue(id || '');
  const { createComment, loading: commentLoading } = useCreateComment();

  if (loading) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-16 text-center">
          <p className="text-muted-foreground">Loading issue...</p>
        </div>
      </MainLayout>
    );
  }

  if (error || !issue) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="font-display text-2xl font-bold text-foreground mb-4">
            Issue Not Found
          </h1>
          <p className="text-muted-foreground mb-6">
            The issue you're looking for doesn't exist or has been removed.
          </p>
          <Button asChild>
            <Link to="/issues">Browse Issues</Link>
          </Button>
        </div>
      </MainLayout>
    );
  }

  const handleVerify = async () => {
    if (!user || !issue) return;

    try {
      // Check if already verified
      const { data: existing } = await supabase
        .from('issue_verifications')
        .select('id')
        .eq('issue_id', issue.id)
        .eq('user_id', user.id)
        .single();

      if (existing) {
        toast({
          title: 'Already Verified',
          description: 'You have already verified this issue.',
        });
        return;
      }

      // Add verification
      const { error } = await supabase
        .from('issue_verifications')
        .insert({
          issue_id: issue.id,
          user_id: user.id,
        });

      if (error) throw error;

      setHasVerified(true);
      toast({
        title: 'Issue Verified!',
        description: 'Thank you for confirming this issue. You earned 10 points!',
      });
      
      // Refresh issue data
      refetch();
    } catch (err: any) {
      toast({
        title: 'Error',
        description: err.message || 'Failed to verify issue.',
        variant: 'destructive',
      });
    }
  };

  const handleComment = async () => {
    if (!comment.trim() || !user || !issue) return;

    try {
      await createComment(issue.id, comment.trim());
      toast({
        title: 'Comment Added',
        description: 'Your comment has been posted.',
      });
      setComment('');
      refetch(); // Refresh to show new comment
    } catch (err: any) {
      toast({
        title: 'Error',
        description: err.message || 'Failed to post comment.',
        variant: 'destructive',
      });
    }
  };

  const timelineSteps = [
    { status: 'reported', label: 'Reported', date: issue.createdAt, completed: true },
    { status: 'under-review', label: 'Under Review', date: issue.status !== 'reported' ? issue.updatedAt : null, completed: issue.status !== 'reported' },
    { status: 'in-progress', label: 'In Progress', date: issue.status === 'in-progress' || issue.status === 'resolved' ? issue.updatedAt : null, completed: issue.status === 'in-progress' || issue.status === 'resolved' },
    { status: 'resolved', label: 'Resolved', date: issue.resolvedAt, completed: issue.status === 'resolved' },
  ];

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link
          to="/issues"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Issues
        </Link>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Issue Header */}
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <StatusBadge status={issue.status} />
                <CategoryBadge category={issue.category} />
              </div>
              <h1 className="font-display text-2xl font-bold text-foreground mb-3">
                {issue.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {issue.location}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {formatDistanceToNow(new Date(issue.createdAt), { addSuffix: true })}
                </span>
              </div>
              <p className="text-foreground leading-relaxed">{issue.description}</p>

              {/* Reported By */}
              <div className="flex items-center gap-3 mt-6 pt-6 border-t border-border">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {issue.reportedBy.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-foreground">Reported by {issue.reportedBy.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {format(new Date(issue.createdAt), 'MMM d, yyyy')}
                  </p>
                </div>
              </div>
            </div>

            {/* Images Placeholder */}
            <div className="rounded-xl border border-border bg-card p-6">
              <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Camera className="h-5 w-5" />
                Photos
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <div className="aspect-video rounded-lg bg-muted flex items-center justify-center">
                  <Camera className="h-8 w-8 text-muted-foreground/50" />
                </div>
                <div className="aspect-video rounded-lg bg-muted flex items-center justify-center">
                  <Camera className="h-8 w-8 text-muted-foreground/50" />
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4 gap-2">
                <Camera className="h-4 w-4" />
                Add Community Photo
              </Button>
            </div>

            {/* Comments */}
            <div className="rounded-xl border border-border bg-card">
              <div className="flex items-center gap-2 px-6 py-4 border-b border-border">
                <MessageSquare className="h-5 w-5 text-muted-foreground" />
                <h2 className="font-display text-lg font-semibold text-foreground">
                  Comments ({issue.comments.length})
                </h2>
              </div>

              <div className="divide-y divide-border">
                {issue.comments.map((comment) => (
                  <div key={comment.id} className="p-6">
                    <div className="flex items-start gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-muted text-muted-foreground text-xs">
                          {comment.author.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-foreground text-sm">
                            {comment.author.name}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                          </span>
                        </div>
                        <p className="text-sm text-foreground">{comment.text}</p>
                      </div>
                    </div>
                  </div>
                ))}

                {issue.comments.length === 0 && (
                  <div className="p-6 text-center text-muted-foreground">
                    No comments yet. Be the first to comment!
                  </div>
                )}
              </div>

              {/* Add Comment */}
              <div className="p-4 border-t border-border">
                <div className="flex gap-3">
                  <Textarea
                    placeholder="Add a comment..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="min-h-[60px]"
                  />
                  <Button onClick={handleComment} disabled={!comment.trim()}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Actions */}
            <div className="rounded-xl border border-border bg-card p-6 space-y-3">
              <Button
                className="w-full gap-2"
                variant={hasVerified ? 'secondary' : 'default'}
                onClick={handleVerify}
                disabled={hasVerified}
              >
                <ThumbsUp className="h-4 w-4" />
                {hasVerified ? 'Verified' : 'I saw this too'}
              </Button>
              <Button variant="outline" className="w-full gap-2">
                <Share2 className="h-4 w-4" />
                Share Issue
              </Button>
              <p className="text-center text-sm text-muted-foreground">
                <CheckCircle2 className="inline h-4 w-4 mr-1" />
                {issue.verifications + (hasVerified ? 1 : 0)} people verified this
              </p>
            </div>

            {/* Status Timeline */}
            <div className="rounded-xl border border-border bg-card p-6">
              <h2 className="font-display text-lg font-semibold text-foreground mb-4">
                Status Timeline
              </h2>
              <div className="space-y-4">
                {timelineSteps.map((step, index) => (
                  <div key={step.status} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-full ${
                          step.completed
                            ? 'bg-secondary text-secondary-foreground'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {step.completed ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          <span className="text-xs">{index + 1}</span>
                        )}
                      </div>
                      {index < timelineSteps.length - 1 && (
                        <div
                          className={`w-0.5 flex-1 mt-1 ${
                            step.completed ? 'bg-secondary' : 'bg-muted'
                          }`}
                        />
                      )}
                    </div>
                    <div className="pb-4">
                      <p
                        className={`font-medium ${
                          step.completed ? 'text-foreground' : 'text-muted-foreground'
                        }`}
                      >
                        {step.label}
                      </p>
                      {step.date && (
                        <p className="text-xs text-muted-foreground">
                          {format(new Date(step.date), 'MMM d, yyyy')}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Before/After (for resolved) */}
            {issue.status === 'resolved' && (
              <div className="rounded-xl border border-border bg-card p-6">
                <h2 className="font-display text-lg font-semibold text-foreground mb-4">
                  Before & After
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-muted-foreground mb-2 text-center">Before</p>
                    <div className="aspect-square rounded-lg bg-muted flex items-center justify-center">
                      <Camera className="h-6 w-6 text-muted-foreground/50" />
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-2 text-center">After</p>
                    <div className="aspect-square rounded-lg bg-secondary/20 flex items-center justify-center">
                      <CheckCircle2 className="h-6 w-6 text-secondary" />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
