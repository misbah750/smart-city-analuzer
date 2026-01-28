import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { useAuth } from '@/contexts/AuthContext';
import { StatCard } from '@/components/ui/stat-card';
import { Button } from '@/components/ui/button';
import { useIssues } from '@/hooks/useIssues';
import { StatusBadge } from '@/components/ui/status-badge';
import { ReportIssueForm } from '@/components/ReportIssueForm';
import {
  FileText,
  Trophy,
  Award,
  Clock,
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default function CitizenDashboard() {
  const { user, isLoading: authLoading, isAuthenticated } = useAuth();
  const { issues, loading: issuesLoading, refetch } = useIssues();

  // Show loading state
  if (authLoading) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-16 text-center">
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </MainLayout>
    );
  }

  // Show dashboard for everyone, but with limited features for non-authenticated users
  // The report form will handle authentication requirements

  // Listen for issue submission to refresh
  useEffect(() => {
    const handleIssueSubmitted = () => {
      refetch();
    };
    window.addEventListener('issueSubmitted', handleIssueSubmitted);
    return () => window.removeEventListener('issueSubmitted', handleIssueSubmitted);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Empty deps - refetch is stable

  // Get user's issues (most recent 3) - only if logged in
  const userIssues = user 
    ? issues.filter(issue => issue.reportedBy.id === user.id).slice(0, 3)
    : [];

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            {user ? `Welcome, ${user.name.split(' ')[0]}!` : 'Report an Issue'}
          </h1>
          <p className="text-muted-foreground">
            {user 
              ? 'Report an issue in your community'
              : 'Help improve your community by reporting issues. You can report without creating an account.'}
          </p>
        </div>

        {/* Quick Stats - Only show if logged in */}
        {user && (
          <div className="grid gap-4 sm:grid-cols-3 mb-8">
            <StatCard
              title="Your Points"
              value={user.points.toLocaleString()}
              description="Keep reporting!"
              icon={Trophy}
              iconClassName="bg-accent/20 text-accent"
            />
            <StatCard
              title="Reports"
              value={user.totalReports}
              description="Total submitted"
              icon={FileText}
              iconClassName="bg-primary/10 text-primary"
            />
            <StatCard
              title="Badges"
              value={user.badges.length}
              description="Earned"
              icon={Award}
              iconClassName="bg-secondary/10 text-secondary"
            />
          </div>
        )}

        {/* Report Issue Form - Main Content */}
        <div className="mb-8">
          <ReportIssueForm />
        </div>

        {/* Recent Reports */}
        {userIssues.length > 0 && (
          <div className="rounded-xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <h2 className="font-display text-lg font-semibold text-foreground">
                Your Recent Reports
              </h2>
              <Link to="/issues" className="text-sm text-primary hover:underline">
                View all
              </Link>
            </div>
            <div className="divide-y divide-border">
              {userIssues.map((issue) => (
                <Link
                  key={issue.id}
                  to={`/issues/${issue.id}`}
                  className="flex items-center gap-4 px-6 py-4 transition-colors hover:bg-muted/30"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{issue.title}</p>
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      <Clock className="h-3 w-3" />
                      {formatDistanceToNow(new Date(issue.createdAt), { addSuffix: true })}
                    </p>
                  </div>
                  <StatusBadge status={issue.status} />
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
