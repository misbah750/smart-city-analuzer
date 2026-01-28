import { cn } from '@/lib/utils';
import { IssueStatus } from '@/types';
import { Circle, Eye, Loader2, CheckCircle2 } from 'lucide-react';

interface StatusBadgeProps {
  status: IssueStatus;
  className?: string;
}

const statusConfig: Record<IssueStatus, { label: string; className: string; icon: typeof Circle }> = {
  'reported': {
    label: 'Reported',
    className: 'bg-status-reported/10 text-status-reported border-status-reported/20',
    icon: Circle,
  },
  'under-review': {
    label: 'Under Review',
    className: 'bg-status-review/10 text-status-review border-status-review/20',
    icon: Eye,
  },
  'in-progress': {
    label: 'In Progress',
    className: 'bg-status-progress/10 text-status-progress border-status-progress/20',
    icon: Loader2,
  },
  'resolved': {
    label: 'Resolved',
    className: 'bg-status-resolved/10 text-status-resolved border-status-resolved/20',
    icon: CheckCircle2,
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        config.className,
        className
      )}
    >
      <Icon className={cn('h-3 w-3', status === 'in-progress' && 'animate-spin')} />
      {config.label}
    </span>
  );
}
