import { cn } from '@/lib/utils';
import { IssueCategory } from '@/types';
import { Wrench, Trash2, Zap, ShieldAlert } from 'lucide-react';

interface CategoryBadgeProps {
  category: IssueCategory;
  className?: string;
  showIcon?: boolean;
}

const categoryConfig: Record<IssueCategory, { label: string; className: string; icon: typeof Wrench }> = {
  'infrastructure': {
    label: 'Infrastructure',
    className: 'bg-blue-100 text-blue-700 border-blue-200',
    icon: Wrench,
  },
  'sanitation': {
    label: 'Sanitation',
    className: 'bg-green-100 text-green-700 border-green-200',
    icon: Trash2,
  },
  'utilities': {
    label: 'Utilities',
    className: 'bg-amber-100 text-amber-700 border-amber-200',
    icon: Zap,
  },
  'public-safety': {
    label: 'Public Safety',
    className: 'bg-red-100 text-red-700 border-red-200',
    icon: ShieldAlert,
  },
};

export function CategoryBadge({ category, className, showIcon = true }: CategoryBadgeProps) {
  const config = categoryConfig[category];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        config.className,
        className
      )}
    >
      {showIcon && <Icon className="h-3 w-3" />}
      {config.label}
    </span>
  );
}
