import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { MapPin, Mail, CheckCircle2 } from 'lucide-react';

export default function VerifyEmailPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md text-center">
        <Link to="/" className="inline-flex items-center gap-2 mb-8">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-hero">
            <MapPin className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display text-xl font-bold text-foreground">CityReporter</span>
        </Link>

        <div className="rounded-xl border border-border bg-card p-8 shadow-lg">
          <div className="mb-6 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10">
              <Mail className="h-8 w-8 text-secondary" />
            </div>
          </div>

          <h1 className="font-display text-2xl font-bold text-foreground mb-3">
            Check your email
          </h1>
          <p className="text-muted-foreground mb-6">
            We've sent a verification link to your email address. Click the link to verify your 
            account and start reporting issues in your community.
          </p>

          <div className="space-y-4 text-left bg-muted/50 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground">Check your inbox</p>
                <p className="text-xs text-muted-foreground">
                  Look for an email from CityReporter
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground">Click the verification link</p>
                <p className="text-xs text-muted-foreground">
                  This will activate your account
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground">Start reporting</p>
                <p className="text-xs text-muted-foreground">
                  Once verified, you can report issues
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <Button variant="outline" className="w-full">
              Resend verification email
            </Button>
            <p className="text-xs text-muted-foreground">
              Didn't receive an email? Check your spam folder or{' '}
              <a href="#" className="text-primary hover:underline">
                contact support
              </a>
            </p>
          </div>
        </div>

        <p className="mt-6 text-sm text-muted-foreground">
          <Link to="/login" className="text-primary hover:underline">
            ← Back to sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
