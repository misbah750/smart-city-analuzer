import { useMemo, memo } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { StatCard } from '@/components/ui/stat-card';
import { StatusBadge } from '@/components/ui/status-badge';
import { useIssues } from '@/hooks/useIssues';
import {
  FileText,
  Users,
  CheckCircle2,
  Clock,
  TrendingUp,
  MapPin,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';

export default function AdminDashboard() {
  const { issues, loading } = useIssues();
  
  // Calculate admin stats from real data
  const adminStats = useMemo(() => {
    const totalIssues = issues.length;
    const issuesByStatus = {
      'reported': issues.filter(i => i.status === 'reported').length,
      'under-review': issues.filter(i => i.status === 'under-review').length,
      'in-progress': issues.filter(i => i.status === 'in-progress').length,
      'resolved': issues.filter(i => i.status === 'resolved').length,
    };
    
    // Get location counts
    const locationCounts: Record<string, number> = {};
    issues.forEach(issue => {
      locationCounts[issue.location] = (locationCounts[issue.location] || 0) + 1;
    });
    const mostReportedLocations = Object.entries(locationCounts)
      .map(([location, count]) => ({ location, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
    
    // Calculate resolution rate
    const resolvedCount = issuesByStatus['resolved'];
    const resolutionRate = totalIssues > 0 ? Math.round((resolvedCount / totalIssues) * 100) : 0;
    
    // Get unique users (reporters)
    const uniqueUsers = new Set(issues.map(i => i.reportedBy.id)).size;
    
    return {
      totalIssues,
      issuesByStatus,
      mostReportedLocations,
      activeUsers: uniqueUsers,
      resolutionRate,
    };
  }, [issues]);
  
  const recentIssues = issues.slice(0, 5);

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground mb-1">
            Dashboard Overview
          </h1>
          <p className="text-muted-foreground">
            Monitor and manage city issues ({adminStats.totalIssues} total)
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Issues"
            value={adminStats.totalIssues}
            description="All time"
            icon={FileText}
            iconClassName="bg-primary/10 text-primary"
          />
          <StatCard
            title="Active Users"
            value={adminStats.activeUsers}
            description="Total reporters"
            icon={Users}
            iconClassName="bg-secondary/10 text-secondary"
          />
          <StatCard
            title="Resolution Rate"
            value={`${adminStats.resolutionRate}%`}
            description="Issues resolved"
            icon={CheckCircle2}
            iconClassName="bg-status-resolved/10 text-status-resolved"
          />
          <StatCard
            title="Pending Review"
            value={adminStats.issuesByStatus['under-review']}
            description="Needs attention"
            icon={Clock}
            iconClassName="bg-status-review/10 text-status-review"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Issues by Status */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-muted-foreground" />
              Issues by Status
            </h2>
            <div className="space-y-4">
              {Object.entries(adminStats.issuesByStatus).map(([status, count]) => {
                const total = adminStats.totalIssues;
                const percentage = total > 0 ? Math.round((count / total) * 100) : 0;
                return (
                  <div key={status}>
                    <div className="flex items-center justify-between mb-1">
                      <StatusBadge status={status as any} />
                      <span className="text-sm text-muted-foreground">{count}</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          status === 'resolved'
                            ? 'bg-status-resolved'
                            : status === 'in-progress'
                            ? 'bg-status-progress'
                            : status === 'under-review'
                            ? 'bg-status-review'
                            : 'bg-status-reported'
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Most Reported Locations */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              Top Locations
            </h2>
            <div className="space-y-3">
              {adminStats.mostReportedLocations.length > 0 ? adminStats.mostReportedLocations.map((location, index) => (
                <div
                  key={location.location}
                  className="flex items-center gap-3"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-medium text-muted-foreground">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {location.location}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-foreground">
                    {location.count}
                  </span>
                </div>
              )) : (
                <p className="text-sm text-muted-foreground">No issues reported yet</p>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-muted-foreground" />
              Needs Attention
            </h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-status-review/10">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-status-review" />
                  <span className="text-sm font-medium text-foreground">Pending Review</span>
                </div>
                <span className="text-sm font-bold text-status-review">
                  {adminStats.issuesByStatus['under-review']}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-status-reported/10">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-status-reported" />
                  <span className="text-sm font-medium text-foreground">New Reports</span>
                </div>
                <span className="text-sm font-bold text-status-reported">
                  {adminStats.issuesByStatus['reported']}
                </span>
              </div>
              <Link
                to="/admin/issues"
                className="block text-center text-sm text-primary hover:underline pt-2"
              >
                View all issues →
              </Link>
            </div>
          </div>
        </div>

        {/* Recent Issues Table */}
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-border">
            <h2 className="font-display text-lg font-semibold text-foreground">
              Recent Issues
            </h2>
            <Link to="/admin/issues" className="text-sm text-primary hover:underline">
              View all
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Issue
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Location
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Status
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Reported
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {recentIssues.length > 0 ? recentIssues.map((issue) => (
                  <tr key={issue.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-medium text-foreground">{issue.title}</p>
                      <p className="text-xs text-muted-foreground">
                        by {issue.reportedBy.name}
                      </p>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {issue.location}
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={issue.status} />
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground whitespace-nowrap">
                      {formatDistanceToNow(new Date(issue.createdAt), { addSuffix: true })}
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-muted-foreground">
                      No issues reported yet. When citizens report issues, they will appear here.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
