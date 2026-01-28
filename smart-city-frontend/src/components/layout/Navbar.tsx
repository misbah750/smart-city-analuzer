import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Menu, X, MapPin, User, LogOut, LayoutDashboard, Shield } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const { user, isAuthenticated, logout, switchRole } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-hero">
              <MapPin className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-display text-lg font-bold text-foreground">
              CityReporter
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-6 md:flex">
            {isAuthenticated ? (
              <>
                <Link to="/issues" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                  Browse Issues
                </Link>
                <Link to="/report" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                  Report Issue
                </Link>
                <Link to="/leaderboard" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                  Leaderboard
                </Link>
              </>
            ) : (
              <>
                <a href="#features" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                  Features
                </a>
                <a href="#leaderboard" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                  Leaderboard
                </a>
              </>
            )}
          </div>

          {/* Auth Buttons / User Menu */}
          <div className="hidden items-center gap-3 md:flex">
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                    <Avatar className="h-9 w-9">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {user?.name.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 bg-card" align="end">
                  <div className="flex items-center gap-2 p-2">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                        {user?.name.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <p className="text-sm font-medium">{user?.name}</p>
                      <p className="text-xs text-muted-foreground">{user?.email}</p>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate('/dashboard')}>
                    <LayoutDashboard className="mr-2 h-4 w-4" />
                    Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/profile')}>
                    <User className="mr-2 h-4 w-4" />
                    Profile
                  </DropdownMenuItem>
                  {user?.role === 'admin' && (
                    <DropdownMenuItem onClick={() => navigate('/admin')}>
                      <Shield className="mr-2 h-4 w-4" />
                      Admin Panel
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  {/* Demo: Role Switcher */}
                  <div className="px-2 py-1.5">
                    <p className="text-xs text-muted-foreground mb-1">Demo: Switch Role</p>
                    <div className="flex gap-1">
                      <Button
                        size="sm"
                        variant={user?.role === 'citizen' ? 'default' : 'outline'}
                        className="h-7 text-xs flex-1"
                        onClick={() => switchRole('citizen')}
                      >
                        Citizen
                      </Button>
                      <Button
                        size="sm"
                        variant={user?.role === 'admin' ? 'default' : 'outline'}
                        className="h-7 text-xs flex-1"
                        onClick={() => switchRole('admin')}
                      >
                        Admin
                      </Button>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Button variant="ghost" onClick={() => navigate('/login')}>
                  Sign In
                </Button>
                <Button onClick={() => navigate('/signup')}>
                  Get Started
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-border py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {isAuthenticated ? (
                <>
                  <Link
                    to="/dashboard"
                    className="px-2 py-2 text-sm font-medium text-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <Link
                    to="/issues"
                    className="px-2 py-2 text-sm font-medium text-muted-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Browse Issues
                  </Link>
                  <Link
                    to="/report"
                    className="px-2 py-2 text-sm font-medium text-muted-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Report Issue
                  </Link>
                  <Link
                    to="/leaderboard"
                    className="px-2 py-2 text-sm font-medium text-muted-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Leaderboard
                  </Link>
                  {user?.role === 'admin' && (
                    <Link
                      to="/admin"
                      className="px-2 py-2 text-sm font-medium text-muted-foreground"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Admin Panel
                    </Link>
                  )}
                  <Button variant="outline" onClick={handleLogout} className="mt-2">
                    Log out
                  </Button>
                </>
              ) : (
                <>
                  <a href="#features" className="px-2 py-2 text-sm font-medium text-muted-foreground">
                    Features
                  </a>
                  <a href="#leaderboard" className="px-2 py-2 text-sm font-medium text-muted-foreground">
                    Leaderboard
                  </a>
                  <div className="flex flex-col gap-2 mt-2">
                    <Button variant="outline" onClick={() => { navigate('/login'); setMobileMenuOpen(false); }}>
                      Sign In
                    </Button>
                    <Button onClick={() => { navigate('/signup'); setMobileMenuOpen(false); }}>
                      Get Started
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
