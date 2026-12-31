import type { LinkProps } from 'react-router';
import { Link } from 'react-router';
import { classNames } from '@/utils/classNames';

interface ButtonLinkProps extends Omit<LinkProps, 'className'> {
  variant?: 'primary' | 'inverse' | 'quiet';
  className?: string;
}

export function ButtonLink({
  variant = 'primary',
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={classNames('button', `button--${variant}`, className)}
      viewTransition
      {...props}
    />
  );
}
