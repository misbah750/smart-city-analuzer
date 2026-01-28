import { Link } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { mockLeaderboard } from '@/data/mockData';
import {
  MapPin,
  Trophy,
  Users,
  TrendingUp,
  Shield,
  Camera,
  MessageSquare,
  Award,
  ArrowRight,
  CheckCircle2,
  Star,
} from 'lucide-react';

const features = [
  {
    icon: Camera,
    title: 'Easy Reporting',
    description: 'Snap a photo, add details, and submit in seconds. Your reports go directly to city officials.',
  },
  {
    icon: MapPin,
    title: 'Location Tracking',
    description: 'Precise location tagging ensures issues are addressed in the right place.',
  },
  {
    icon: TrendingUp,
    title: 'Real-time Updates',
    description: 'Track the status of your reports from submission to resolution.',
  },
  {
    icon: Users,
    title: 'Community Verification',
    description: 'Other citizens can verify issues, helping prioritize what matters most.',
  },
  {
    icon: Trophy,
    title: 'Earn Rewards',
    description: 'Gain points and badges for your civic contributions. Climb the leaderboard!',
  },
  {
    icon: MessageSquare,
    title: 'Engage & Discuss',
    description: 'Comment on issues, share updates, and collaborate with neighbors.',
  },
];

const stats = [
  { value: '10K+', label: 'Issues Reported' },
  { value: '65%', label: 'Resolution Rate' },
  { value: '5K+', label: 'Active Citizens' },
  { value: '50+', label: 'Neighborhoods' },
];

export default function LandingPage() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/50 py-20 lg:py-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute right-1/4 bottom-1/4 h-64 w-64 rounded-full bg-secondary/10 blur-3xl" />
        </div>
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-muted-foreground shadow-sm">
              <Shield className="h-4 w-4 text-primary" />
              Making cities better, together
            </div>
            <h1 className="mb-6 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Report City Issues.{' '}
              <span className="text-gradient-hero">Get Them Fixed.</span>
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground lg:text-xl">
              Empower your community by reporting potholes, broken streetlights, and other civic issues. 
              Track progress, earn rewards, and make your city a better place.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" className="gap-2 text-base" asChild>
                <Link to="/signup">
                  Start Reporting
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-base" asChild>
                <Link to="/issues">Browse Issues</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-card py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="font-display text-3xl font-bold text-foreground lg:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <h2 className="mb-4 font-display text-3xl font-bold text-foreground lg:text-4xl">
              Everything You Need to Make a Difference
            </h2>
            <p className="text-lg text-muted-foreground">
              Our platform makes it easy to report issues, track progress, and engage with your community.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group rounded-xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:border-primary/50 hover:shadow-md"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 font-display text-lg font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gamification Preview */}
      <section className="bg-muted/50 py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/20 px-3 py-1 text-sm font-medium text-accent-foreground">
                <Trophy className="h-4 w-4 text-accent" />
                Gamification
              </div>
              <h2 className="mb-4 font-display text-3xl font-bold text-foreground lg:text-4xl">
                Earn Rewards for Your Civic Contributions
              </h2>
              <p className="mb-6 text-lg text-muted-foreground">
                Every report, verification, and comment earns you points. Collect badges, climb the leaderboard, 
                and become a recognized community hero.
              </p>

              <div className="space-y-4">
                {[
                  { icon: Star, text: 'Earn points for every report and verification' },
                  { icon: Award, text: 'Unlock exclusive badges like Civic Hero & Street Guardian' },
                  { icon: Trophy, text: 'Compete on monthly leaderboards' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                      <item.icon className="h-4 w-4" />
                    </div>
                    <span className="text-foreground">{item.text}</span>
                  </div>
                ))}
              </div>

              <Button className="mt-8 gap-2" asChild>
                <Link to="/signup">
                  Start Earning
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            {/* Badges Preview */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { emoji: '🎯', name: 'First Reporter', desc: 'Submit your first report' },
                { emoji: '🦸', name: 'Civic Hero', desc: 'Reach 1000 points' },
                { emoji: '🛡️', name: 'Street Guardian', desc: 'Report 20+ issues' },
                { emoji: '👁️', name: 'Verified Spotter', desc: 'Verify 50 issues' },
              ].map((badge, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-border bg-card p-4 text-center shadow-sm transition-transform hover:scale-105"
                >
                  <div className="mb-2 text-4xl">{badge.emoji}</div>
                  <h4 className="font-semibold text-foreground">{badge.name}</h4>
                  <p className="text-xs text-muted-foreground">{badge.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leaderboard Preview */}
      <section id="leaderboard" className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="mb-4 font-display text-3xl font-bold text-foreground lg:text-4xl">
              Top Community Contributors
            </h2>
            <p className="text-lg text-muted-foreground">
              See who's making the biggest impact in our city this month.
            </p>
          </div>

          <div className="mx-auto max-w-2xl">
            <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
              <div className="bg-muted/50 px-6 py-4 border-b border-border">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-accent" />
                  Monthly Leaderboard
                </h3>
              </div>
              <div className="divide-y divide-border">
                {mockLeaderboard.slice(0, 5).map((entry, index) => (
                  <div
                    key={entry.user.id}
                    className="flex items-center gap-4 px-6 py-4 transition-colors hover:bg-muted/30"
                  >
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full font-bold text-sm ${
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
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
                      {entry.user.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{entry.user.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {entry.reportsThisMonth} reports this month
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-foreground">{entry.points.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">points</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-muted/30 px-6 py-3 text-center border-t border-border">
                <Link
                  to="/leaderboard"
                  className="text-sm font-medium text-primary hover:underline"
                >
                  View Full Leaderboard →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-hero py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 font-display text-3xl font-bold text-primary-foreground lg:text-4xl">
            Ready to Make a Difference?
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-lg text-primary-foreground/80">
            Join thousands of citizens who are actively improving their communities. 
            Start reporting today.
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="gap-2 bg-card text-foreground hover:bg-card/90"
            asChild
          >
            <Link to="/signup">
              <CheckCircle2 className="h-5 w-5" />
              Get Started for Free
            </Link>
          </Button>
        </div>
      </section>
    </MainLayout>
  );
}
