import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Issue, IssueCategory, IssueStatus } from '@/types';
import { useAuth } from '@/contexts/AuthContext';

// Optimized helper - no async queries, just data transformation
const mapIssue = (dbIssue: any): Issue => {
  const reporter = dbIssue.user_profiles || {};
  
  const comments = (dbIssue.comments || []).map((c: any) => ({
    id: c.id,
    text: c.text,
    images: c.images || [],
    createdAt: c.created_at,
    author: {
      id: c.user_profiles?.id || '',
      email: c.user_profiles?.email || '',
      name: c.user_profiles?.name || 'Unknown',
      avatar: c.user_profiles?.avatar || undefined,
      role: c.user_profiles?.role || 'citizen',
      points: 0,
      totalReports: 0,
      badges: [],
      createdAt: '',
    },
  }));

  return {
    id: dbIssue.id,
    title: dbIssue.title,
    description: dbIssue.description,
    category: dbIssue.category as IssueCategory,
    status: dbIssue.status as IssueStatus,
    location: dbIssue.location,
    images: dbIssue.images || [],
    reportedBy: {
      id: reporter.id || dbIssue.reported_by || '',
      email: reporter.email || '',
      name: reporter.name || 'Unknown',
      avatar: reporter.avatar || undefined,
      role: reporter.role || 'citizen',
      points: reporter.points || 0,
      totalReports: reporter.total_reports || 0,
      badges: [],
      createdAt: reporter.created_at || '',
    },
    verifications: dbIssue.verifications || 0,
    comments,
    createdAt: dbIssue.created_at,
    updatedAt: dbIssue.updated_at,
    resolvedAt: dbIssue.resolved_at || undefined,
    beforeImage: dbIssue.before_image || undefined,
    afterImage: dbIssue.after_image || undefined,
  };
};

export function useIssues() {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchIssues();
  }, []);

  const fetchIssues = async () => {
    try {
      setLoading(true);
      
      // Optimized: Fetch everything in ONE query with joins
      const { data, error: fetchError } = await supabase
        .from('issues')
        .select(`
          *,
          user_profiles!issues_reported_by_fkey (
            id,
            name,
            email,
            avatar,
            role,
            points,
            total_reports,
            created_at
          ),
          comments (
            id,
            text,
            images,
            created_at,
            user_profiles!comments_author_id_fkey (
              id,
              name,
              email,
              avatar,
              role
            )
          )
        `)
        .order('created_at', { ascending: false });

      if (fetchError) {
        // Log but continue gracefully
        console.warn('Issues fetch warning:', fetchError.message);
        setIssues([]);
        setError(null);
        setLoading(false);
        return;
      }

      // Map issues synchronously
      const mappedIssues = (data || []).map((issue) => mapIssue(issue));

      setIssues(mappedIssues);
      setError(null);
    } catch (err: any) {
      console.warn('Error fetching issues:', err);
      // Graceful fallback
      setIssues([]);
      setError(null);
    } finally {
      setLoading(false);
    }
  };

  return { issues, loading, error, refetch: fetchIssues };
}

export function useIssue(id: string) {
  const [issue, setIssue] = useState<Issue | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetchIssue(id);
    }
  }, [id]);

  const fetchIssue = async (issueId: string) => {
    try {
      setLoading(true);
      
      // Optimized: Single query with JOINs
      const { data, error: fetchError } = await supabase
        .from('issues')
        .select(`
          *,
          user_profiles!issues_reported_by_fkey (
            id, name, email, avatar, role, points, total_reports, created_at
          ),
          comments (
            id, text, images, created_at,
            user_profiles!comments_author_id_fkey (
              id, name, email, avatar, role
            )
          )
        `)
        .eq('id', issueId)
        .single();

      if (fetchError) throw fetchError;

      if (data) {
        const mappedIssue = mapIssue(data);
        setIssue(mappedIssue);
      }
      setError(null);
    } catch (err: any) {
      console.error('Error fetching issue:', err);
      setError(err.message || 'Failed to fetch issue');
    } finally {
      setLoading(false);
    }
  };

  return { issue, loading, error, refetch: () => fetchIssue(id) };
}

export function useCreateIssue() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const createIssue = async (issueData: {
    title: string;
    description: string;
    category: IssueCategory;
    location: string;
    images?: string[];
  }) => {
    if (!user) {
      throw new Error('Please sign up or log in to report issues. Creating an account is free and helps us track your reports!');
    }

    try {
      setLoading(true);

      const { data, error: createError } = await supabase
        .from('issues')
        .insert({
          title: issueData.title,
          description: issueData.description,
          category: issueData.category,
          location: issueData.location,
          images: issueData.images || [],
          reported_by: user.id,
          status: 'reported',
          verifications: 0,
        })
        .select()
        .single();

      if (createError) throw createError;

      // Update user's total reports (only if logged in user)
      if (user) {
        const { data: currentProfile } = await supabase
          .from('user_profiles')
          .select('total_reports')
          .eq('id', user.id)
          .single();

        if (currentProfile) {
          await supabase
            .from('user_profiles')
            .update({ total_reports: (currentProfile.total_reports || 0) + 1 })
            .eq('id', user.id);
        }

        // Award "First Reporter" badge if it's their first report
        if (user.totalReports === 0) {
          const { data: badge } = await supabase
            .from('badges')
            .select('id')
            .eq('type', 'first-reporter')
            .single();

          if (badge) {
            await supabase.from('user_badges').insert({
              user_id: user.id,
              badge_id: badge.id,
            });
          }
        }
      }

      return data;
    } catch (err: any) {
      console.error('Error creating issue:', err);
      throw new Error(err.message || 'Failed to create issue');
    } finally {
      setLoading(false);
    }
  };

  return { createIssue, loading };
}
