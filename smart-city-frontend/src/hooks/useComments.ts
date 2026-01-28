import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Comment } from '@/types';
import { useAuth } from '@/contexts/AuthContext';

export function useCreateComment() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const createComment = async (issueId: string, text: string, images?: string[]) => {
    if (!user) {
      throw new Error('You must be logged in to comment');
    }

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('comments')
        .insert({
          issue_id: issueId,
          text,
          author_id: user.id,
          images: images || [],
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (err: any) {
      console.error('Error creating comment:', err);
      throw new Error(err.message || 'Failed to create comment');
    } finally {
      setLoading(false);
    }
  };

  return { createComment, loading };
}
