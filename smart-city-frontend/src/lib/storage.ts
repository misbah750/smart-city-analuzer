import { supabase } from './supabaseClient';

const BUCKET_NAME = 'issue-images';

/**
 * Upload image to Supabase Storage
 * Returns the public URL of the uploaded image
 */
export async function uploadImage(file: File, userId: string): Promise<string> {
  try {
    // Create unique filename (use 'anonymous' folder if userId starts with 'temp_')
    const fileExt = file.name.split('.').pop();
    const folder = userId.startsWith('temp_') ? 'anonymous' : userId;
    const fileName = `${folder}/${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;

    // Upload file
    const { data, error } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (error) {
      // If bucket doesn't exist, provide helpful error
      if (error.message.includes('Bucket not found') || error.message.includes('does not exist')) {
        throw new Error('Storage bucket not configured. Please create "issue-images" bucket in Supabase Storage. See STORAGE_SETUP.md for instructions.');
      }
      // If unauthorized, might need to be logged in for storage
      if (error.message.includes('new row violates row-level security') || error.message.includes('permission')) {
        throw new Error('Storage permissions not configured. Please set up storage policies in Supabase.');
      }
      throw error;
    }

    // Get public URL
    const { data: urlData } = supabase.storage
      .from(BUCKET_NAME)
      .getPublicUrl(fileName);

    return urlData.publicUrl;
  } catch (error: any) {
    console.error('Error uploading image:', error);
    throw new Error(error.message || 'Failed to upload image');
  }
}

/**
 * Upload multiple images
 */
export async function uploadImages(files: File[], userId: string): Promise<string[]> {
  const uploadPromises = files.map(file => uploadImage(file, userId));
  return Promise.all(uploadPromises);
}
