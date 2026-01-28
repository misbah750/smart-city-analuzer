import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole } from '@/types';
import { supabase } from '@/lib/supabaseClient';
import type { Session, User as SupabaseUser } from '@supabase/supabase-js';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  switchRole: (role: UserRole) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Helper function to fetch user profile from database
const fetchUserProfile = async (userId: string): Promise<User | null> => {
  try {
    // Fetch user profile with timeout
    const { data: profile, error: profileError } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (profileError) {
      // If table doesn't exist, return null gracefully
      if (profileError.code === '42P01' || profileError.message?.includes('does not exist')) {
        console.warn('User profiles table does not exist. Please run database migrations.');
        return null;
      }
      console.error('Error fetching user profile:', profileError);
      return null;
    }
    
    if (!profile) {
      return null;
    }

    // Fetch user badges
    const { data: userBadges, error: badgesError } = await supabase
      .from('user_badges')
      .select(`
        badge_id,
        earned_at,
        badges (
          id,
          type,
          name,
          description,
          icon
        )
      `)
      .eq('user_id', userId);

    const badges = userBadges?.map((ub: any) => ({
      id: ub.badges.id,
      type: ub.badges.type,
      name: ub.badges.name,
      description: ub.badges.description,
      icon: ub.badges.icon,
      earnedAt: ub.earned_at,
    })) || [];

    return {
      id: profile.id,
      email: profile.email,
      name: profile.name,
      avatar: profile.avatar || undefined,
      role: profile.role as UserRole,
      points: profile.points || 0,
      totalReports: profile.total_reports || 0,
      badges: badges,
      createdAt: profile.created_at,
    };
  } catch (error) {
    console.error('Error in fetchUserProfile:', error);
    return null;
  }
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [session, setSession] = useState<Session | null>(null);

  // Check for existing session on mount
  useEffect(() => {
    let mounted = true;
    
    // Simplified session initialization
    const initAuth = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        
        if (!mounted) return;
        
        setSession(session);
        
        if (session?.user) {
          const userProfile = await fetchUserProfile(session.user.id);
          if (mounted && userProfile) {
            setUser(userProfile);
          }
        }
        
        setIsLoading(false);
      } catch (error) {
        console.error('Auth init error:', error);
        setIsLoading(false);
      }
    };
    
    initAuth();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!mounted || event === 'INITIAL_SESSION') return;
      
      setSession(session);
      
      if (session?.user) {
        const userProfile = await fetchUserProfile(session.user.id);
        if (mounted && userProfile) {
          setUser(userProfile);
        }
      } else {
        setUser(null);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const login = async (email: string, password: string) => {
    try {
      setIsLoading(true);
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        console.error('Supabase auth error:', error);
        throw error;
      }

      if (data.user) {
        // Wait a moment for profile to be created if it doesn't exist
        await new Promise(resolve => setTimeout(resolve, 300));
        
        // Fetch user profile from database
        const userProfile = await fetchUserProfile(data.user.id);
        if (userProfile) {
          setUser(userProfile);
        } else {
          // If profile doesn't exist, create it manually
          const { error: profileError } = await supabase
            .from('user_profiles')
            .insert({
              id: data.user.id,
              email: data.user.email || '',
              name: data.user.user_metadata?.name || data.user.email?.split('@')[0] || 'User',
              role: 'citizen',
              points: 0,
              total_reports: 0,
            });
          
          if (!profileError) {
            const newProfile = await fetchUserProfile(data.user.id);
            if (newProfile) {
              setUser(newProfile);
            }
          }
        }
      }
    } catch (error: any) {
      console.error('Login error in AuthContext:', error);
      throw error; // Re-throw to be caught by LoginPage
    } finally {
      // Always reset loading state
      setIsLoading(false);
    }
  };

  const signup = async (email: string, password: string, name: string) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name: name,
          },
        },
      });

      if (error) throw error;

      // The handle_new_user trigger will automatically create the profile
      // Wait a bit for the trigger to complete, then fetch the profile
      if (data.user) {
        // Small delay to ensure trigger has completed
        await new Promise(resolve => setTimeout(resolve, 500));
        const userProfile = await fetchUserProfile(data.user.id);
        if (userProfile) {
          setUser(userProfile);
        }
      }
    } catch (error: any) {
      setIsLoading(false);
      throw new Error(error.message || 'Failed to sign up');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      setUser(null);
      setSession(null);
    } catch (error: any) {
      throw new Error(error.message || 'Failed to logout');
    } finally {
      setIsLoading(false);
    }
  };

  const switchRole = async (role: UserRole) => {
    if (user) {
      try {
        // Update role in user_profiles table
        const { error } = await supabase
          .from('user_profiles')
          .update({ role })
          .eq('id', user.id);

        if (error) throw error;

        // Update local state
        setUser({ ...user, role });
      } catch (error) {
        console.error('Error updating role:', error);
      }
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user && !!session,
      isLoading,
      login,
      signup,
      logout,
      switchRole,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
