import React from 'react';
import type { LucideIcon } from 'lucide-react';

export type IconBadgeVariant =
  | 'navy'
  | 'orange'
  | 'glass-navy'
  | 'glass-orange'
  | 'dark-glass';

export type IconBadgeSize = 'sm' | 'md' | 'lg' | 'xl';

interface IconBadgeProps {
  icon: LucideIcon;
  variant?: IconBadgeVariant;
  size?: IconBadgeSize;
  rounded?: 'xl' | '2xl' | 'full';
  hoverSwap?: 'orange' | 'navy' | 'none';
  className?: string;
}

const SIZE_MAP: Record<IconBadgeSize, { box: string; icon: string }> = {
  sm: { box: 'h-9 w-9', icon: 'h-4 w-4' },
  md: { box: 'h-12 w-12', icon: 'h-[22px] w-[22px]' },
  lg: { box: 'h-14 w-14', icon: 'h-6 w-6' },
  xl: { box: 'h-16 w-16', icon: 'h-7 w-7' },
};

const VARIANT_MAP: Record<IconBadgeVariant, string> = {
  navy:
    'bg-gradient-to-br from-[#0D56A8] via-navy to-navy-deep text-white ring-1 ring-inset ring-white/20 shadow-[0_10px_22px_-8px_rgba(7,59,120,0.5)]',
  orange:
    'bg-gradient-to-br from-[#FF9240] via-racing to-[#D45A0D] text-white ring-1 ring-inset ring-white/25 shadow-[0_10px_22px_-8px_rgba(244,119,33,0.5)]',
  'glass-navy':
    'bg-gradient-to-br from-navy-50 via-white to-navy-100/80 text-navy border border-navy/15 shadow-[0_6px_16px_-6px_rgba(7,59,120,0.18),inset_0_1px_0_rgba(255,255,255,0.9)]',
  'glass-orange':
    'bg-gradient-to-br from-racing-light via-white to-orange-100/75 text-racing border border-racing/20 shadow-[0_6px_16px_-6px_rgba(244,119,33,0.22),inset_0_1px_0_rgba(255,255,255,0.9)]',
  'dark-glass':
    'bg-gradient-to-br from-white/15 to-white/5 text-orange-300 ring-1 ring-inset ring-white/20 backdrop-blur-sm shadow-[0_8px_20px_-8px_rgba(0,0,0,0.35)]',
};

const HOVER_MAP: Record<NonNullable<IconBadgeProps['hoverSwap']>, string> = {
  none: '',
  orange:
    'group-hover:bg-gradient-to-br group-hover:from-[#FF9240] group-hover:via-racing group-hover:to-[#D45A0D] group-hover:text-white group-hover:border-transparent group-hover:ring-1 group-hover:ring-inset group-hover:ring-white/25 group-hover:shadow-[0_12px_24px_-8px_rgba(244,119,33,0.55)]',
  navy:
    'group-hover:bg-gradient-to-br group-hover:from-[#0D56A8] group-hover:via-navy group-hover:to-navy-deep group-hover:text-white group-hover:border-transparent group-hover:ring-1 group-hover:ring-inset group-hover:ring-white/20 group-hover:shadow-[0_12px_24px_-8px_rgba(7,59,120,0.55)]',
};

export const IconBadge: React.FC<IconBadgeProps> = ({
  icon: Icon,
  variant = 'navy',
  size = 'md',
  rounded = 'xl',
  hoverSwap = 'none',
  className = '',
}) => {
  const s = SIZE_MAP[size];
  const r =
    rounded === 'full' ? 'rounded-full' : rounded === '2xl' ? 'rounded-2xl' : 'rounded-xl';

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-[1.04] ${s.box} ${r} ${VARIANT_MAP[variant]} ${HOVER_MAP[hoverSwap]} ${className}`}
    >
      {/* Subtle specular sheen */}
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent"
        aria-hidden="true"
      />
      <Icon className={`relative ${s.icon}`} strokeWidth={1.75} />
    </span>
  );
};
