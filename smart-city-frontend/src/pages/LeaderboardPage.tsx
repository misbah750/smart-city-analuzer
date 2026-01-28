import { MainLayout } from '@/components/layout/MainLayout';
import { mockLeaderboard } from '@/data/mockData';
import { Trophy, Medal, Star, TrendingUp, Award } from 'lucide-react';

const badges = [
  { emoji: '🎯', name: 'First Reporter', description: 'Submit your first issue report', requirement: '1 report' },
  { emoji: '🦸', name: 'Civic Hero', description: 'Reach 1000 contribution points', requirement: '1000 points' },
  { emoji: '🛡️', name: 'Street Guardian', description: 'Report 20 or more issues', requirement: '20 reports' },
  { emoji: '👁️', name: 'Verified Spotter', description: 'Verify 50 community issues', requirement: '50 verifications' },
  { emoji: '🏆', name: 'Community Champion', description: 'Reach top 10 on monthly leaderboard', requirement: 'Top 10 rank' },
  { emoji: '⚡', name: 'Problem Solver', description: 'Have 10 issues you reported get resolved', requirement: '10 resolved' },
];

export default function LeaderboardPage() {
  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-accent/20 px-4 py-1.5 text-sm font-medium text-accent-foreground mb-4">
            <Trophy className="h-4 w-4 text-accent" />
            Gamification
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground mb-3 lg:text-4xl">
            Community Leaderboard
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Recognize the top contributors making our city a better place
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Leaderboard */}
          <div className="lg:col-span-2">
            {/* Top 3 Podium */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {/* 2nd Place */}
              <div className="flex flex-col items-center pt-8">
                <div className="relative">
                  <div className="h-16 w-16 rounded-full bg-gray-200 flex items-center justify-center text-2xl font-bold text-gray-600">
                    {mockLeaderboard[1].user.name.charAt(0)}
                  </div>
                  <div className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center font-bold text-gray-700">
                    2
                  </div>
                </div>
                <p className="mt-4 font-semibold text-foreground text-center">
                  {mockLeaderboard[1].user.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {mockLeaderboard[1].points.toLocaleString()} pts
                </p>
                <div className="h-20 w-full bg-gray-200 rounded-t-lg mt-2" />
              </div>

              {/* 1st Place */}
              <div className="flex flex-col items-center">
                <div className="relative">
                  <div className="h-20 w-20 rounded-full bg-gradient-badge flex items-center justify-center text-3xl font-bold text-primary-foreground shadow-lg">
                    {mockLeaderboard[0].user.name.charAt(0)}
                  </div>
                  <div className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full bg-gradient-badge flex items-center justify-center font-bold text-primary-foreground shadow-md">
                    1
                  </div>
                </div>
                <Trophy className="h-6 w-6 text-accent mt-2" />
                <p className="mt-2 font-bold text-foreground text-center text-lg">
                  {mockLeaderboard[0].user.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {mockLeaderboard[0].points.toLocaleString()} pts
                </p>
                <div className="h-28 w-full bg-gradient-badge rounded-t-lg mt-2" />
              </div>

              {/* 3rd Place */}
              <div className="flex flex-col items-center pt-12">
                <div className="relative">
                  <div className="h-14 w-14 rounded-full bg-amber-100 flex items-center justify-center text-xl font-bold text-amber-700">
                    {mockLeaderboard[2].user.name.charAt(0)}
                  </div>
                  <div className="absolute -bottom-2 -right-2 h-7 w-7 rounded-full bg-amber-200 flex items-center justify-center font-bold text-amber-700 text-sm">
                    3
                  </div>
                </div>
                <p className="mt-4 font-semibold text-foreground text-center text-sm">
                  {mockLeaderboard[2].user.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {mockLeaderboard[2].points.toLocaleString()} pts
                </p>
                <div className="h-16 w-full bg-amber-100 rounded-t-lg mt-2" />
              </div>
            </div>

            {/* Full Leaderboard */}
            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <div className="bg-muted/50 px-6 py-4 border-b border-border">
                <h2 className="font-display font-semibold text-foreground flex items-center gap-2">
                  <Medal className="h-5 w-5 text-primary" />
                  Monthly Rankings
                </h2>
              </div>
              <div className="divide-y divide-border">
                {mockLeaderboard.map((entry, index) => (
                  <div
                    key={entry.user.id}
                    className="flex items-center gap-4 px-6 py-4 hover:bg-muted/30 transition-colors"
                  >
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full font-bold text-sm ${
                        index === 0
                          ? 'bg-gradient-badge text-primary-foreground'
                          : index === 1
                          ? 'bg-gray-200 text-gray-700'
                          : index === 2
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {entry.rank}
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
                      {entry.user.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">{entry.user.name}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-2">
                        <span>{entry.reportsThisMonth} reports this month</span>
                        {index < 3 && (
                          <span className="inline-flex items-center gap-1 text-secondary">
                            <TrendingUp className="h-3 w-3" />
                            Top 3
                          </span>
                        )}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-foreground">{entry.points.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">points</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Badges Sidebar */}
          <div className="space-y-6">
            <div className="rounded-xl border border-border bg-card p-6">
              <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Award className="h-5 w-5 text-accent" />
                Badges to Earn
              </h2>
              <div className="space-y-4">
                {badges.map((badge, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <span className="text-2xl">{badge.emoji}</span>
                    <div>
                      <p className="font-medium text-foreground">{badge.name}</p>
                      <p className="text-xs text-muted-foreground">{badge.description}</p>
                      <p className="text-xs text-primary mt-1">{badge.requirement}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Points Guide */}
            <div className="rounded-xl border border-border bg-card p-6">
              <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Star className="h-5 w-5 text-accent" />
                How to Earn Points
              </h2>
              <div className="space-y-3">
                {[
                  { action: 'Submit a report', points: '+50' },
                  { action: 'Verify an issue', points: '+10' },
                  { action: 'Add a comment', points: '+5' },
                  { action: 'Upload a photo', points: '+15' },
                  { action: 'Issue resolved', points: '+100' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-foreground">{item.action}</span>
                    <span className="text-sm font-semibold text-secondary">{item.points}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
