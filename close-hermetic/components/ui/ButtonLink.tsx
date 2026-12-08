import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';

type Variant = 'primary' | 'dark' | 'outline';

interface Props extends Omit<ComponentProps<typeof Link>, 'className'> {
  variant?: Variant;
  size?: 'md' | 'sm';
  arrow?: boolean;
  icon?: ReactNode;
  className?: string;
}

/** Enlace con aspecto de botón. Para enlaces externos (tel:, wa.me) usa <a className="btn ..."> */
export function ButtonLink({ variant = 'primary', size = 'md', arrow = true, icon, className = '', children, ...rest }: Props) {
  return (
    <Link {...rest} className={`btn btn-${variant} ${size === 'sm' ? 'btn-sm' : ''} ${className}`}>
      {icon}
      <span>{children}</span>
      {arrow && <ArrowRight aria-hidden className="btn-arrow size-[1.1em]" strokeWidth={2} />}
    </Link>
  );
}
