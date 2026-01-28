import { AdminLayout } from '@/components/layout/AdminLayout';
import { mockAdminStats } from '@/data/mockData';
import { BarChart3, PieChart, TrendingUp, MapPin } from 'lucide-react';

export default function AdminAnalyticsPage() {
  const categoryData = [
    { name: 'Infrastructure', value: 45, color: 'bg-blue-500' },
    { name: 'Sanitation', value: 28, color: 'bg-green-500' },
    { name: 'Utilities', value: 18, color: 'bg-amber-500' },
    { name: 'Public Safety', value: 9, color: 'bg-red-500' },
  ];

  const monthlyData = [
    { month: 'Jan', issues: 42, resolved: 28 },
    { month: 'Feb', issues: 56, resolved: 35 },
    { month: 'Mar', issues: 48, resolved: 41 },
    { month: 'Apr', issues: 62, resolved: 45 },
    { month: 'May', issues: 71, resolved: 52 },
    { month: 'Jun', issues: 58, resolved: 48 },
  ];

  const maxIssues = Math.max(...monthlyData.map((d) => d.issues));

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground mb-1">
            Reports & Analytics
          </h1>
          <p className="text-muted-foreground">
            Insights and statistics about city issues
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Issues by Category */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="font-display text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
              <PieChart className="h-5 w-5 text-muted-foreground" />
              Issues by Category
            </h2>
            <div className="flex items-center justify-center mb-6">
              <div className="relative h-40 w-40">
                {/* Simple donut chart visualization */}
                <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36">
                  <circle
                    cx="18"
                    cy="18"
                    r="15.9"
                    fill="none"
                    className="stroke-muted"
                    strokeWidth="3"
                  />
                  {categoryData.reduce(
                    (acc, cat, i) => {
                      const dashArray = (cat.value / 100) * 100;
                      const dashOffset = 100 - acc.offset;
                      const colors = ['stroke-blue-500', 'stroke-green-500', 'stroke-amber-500', 'stroke-red-500'];
                      acc.elements.push(
                        <circle
                          key={i}
                          cx="18"
                          cy="18"
                          r="15.9"
                          fill="none"
                          className={colors[i]}
                          strokeWidth="3"
                          strokeDasharray={`${dashArray} ${100 - dashArray}`}
                          strokeDashoffset={dashOffset}
                        />
                      );
                      acc.offset += dashArray;
                      return acc;
                    },
                    { elements: [] as JSX.Element[], offset: 0 }
                  ).elements}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <p className="text-2xl font-bold text-foreground">{mockAdminStats.totalIssues}</p>
                  <p className="text-xs text-muted-foreground">Total</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {categoryData.map((cat) => (
                <div key={cat.name} className="flex items-center gap-2">
                  <div className={`h-3 w-3 rounded-full ${cat.color}`} />
                  <span className="text-sm text-foreground">{cat.name}</span>
                  <span className="text-sm font-medium text-muted-foreground ml-auto">
                    {cat.value}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Issues by Area */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="font-display text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              Issues by Area
            </h2>
            <div className="space-y-4">
              {mockAdminStats.mostReportedLocations.map((location, index) => {
                const maxCount = mockAdminStats.mostReportedLocations[0].count;
                const percentage = (location.count / maxCount) * 100;
                return (
                  <div key={location.location}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-foreground">{location.location}</span>
                      <span className="text-sm font-medium text-muted-foreground">
                        {location.count} issues
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Monthly Trend */}
          <div className="rounded-xl border border-border bg-card p-6 lg:col-span-2">
            <h2 className="font-display text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-muted-foreground" />
              Monthly Issue Trend
            </h2>
            <div className="flex items-end gap-4 h-48">
              {monthlyData.map((data) => (
                <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex gap-1 items-end h-36">
                    <div
                      className="flex-1 bg-primary/20 rounded-t"
                      style={{ height: `${(data.issues / maxIssues) * 100}%` }}
                      title={`${data.issues} issues`}
                    />
                    <div
                      className="flex-1 bg-secondary rounded-t"
                      style={{ height: `${(data.resolved / maxIssues) * 100}%` }}
                      title={`${data.resolved} resolved`}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">{data.month}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded bg-primary/20" />
                <span className="text-sm text-muted-foreground">Reported</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded bg-secondary" />
                <span className="text-sm text-muted-foreground">Resolved</span>
              </div>
            </div>
          </div>

          {/* Resolution Rate */}
          <div className="rounded-xl border border-border bg-card p-6 lg:col-span-2">
            <h2 className="font-display text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-muted-foreground" />
              Resolution Metrics
            </h2>
            <div className="grid gap-6 sm:grid-cols-3">
              <div className="text-center p-4 rounded-lg bg-muted/50">
                <p className="text-3xl font-bold text-foreground mb-1">
                  {mockAdminStats.resolutionRate}%
                </p>
                <p className="text-sm text-muted-foreground">Resolution Rate</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-muted/50">
                <p className="text-3xl font-bold text-foreground mb-1">4.2</p>
                <p className="text-sm text-muted-foreground">Avg. Days to Resolve</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-muted/50">
                <p className="text-3xl font-bold text-foreground mb-1">8.5</p>
                <p className="text-sm text-muted-foreground">Avg. Verifications</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
