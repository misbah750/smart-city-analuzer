// User & Auth Types
export type UserRole = 'citizen' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: UserRole;
  points: number;
  totalReports: number;
  badges: Badge[];
  createdAt: string;
}

// Issue Types
export type IssueCategory = 'infrastructure' | 'sanitation' | 'utilities' | 'public-safety';
export type IssueStatus = 'reported' | 'under-review' | 'in-progress' | 'resolved';

export interface Issue {
  id: string;
  title: string;
  description: string;
  category: IssueCategory;
  status: IssueStatus;
  location: string;
  images: string[];
  reportedBy: User;
  verifications: number;
  comments: Comment[];
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  beforeImage?: string;
  afterImage?: string;
}

export interface Comment {
  id: string;
  text: string;
  author: User;
  createdAt: string;
  images?: string[];
}

// Gamification Types
export type BadgeType = 'first-reporter' | 'civic-hero' | 'community-champion' | 'street-guardian' | 'verified-spotter' | 'problem-solver';

export interface Badge {
  id: string;
  type: BadgeType;
  name: string;
  description: string;
  icon: string;
  earnedAt: string;
}

export interface LeaderboardEntry {
  rank: number;
  user: User;
  points: number;
  reportsThisMonth: number;
}

// Activity Types
export interface Activity {
  id: string;
  type: 'report' | 'verification' | 'comment' | 'badge' | 'status-change';
  title: string;
  description: string;
  timestamp: string;
  issueId?: string;
}

// Admin Stats
export interface AdminStats {
  totalIssues: number;
  issuesByStatus: Record<IssueStatus, number>;
  mostReportedLocations: { location: string; count: number }[];
  activeUsers: number;
  resolutionRate: number;
}
