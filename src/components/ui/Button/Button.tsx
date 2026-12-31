import type { ComponentProps } from 'react';
import { classNames } from '@/utils/classNames';

interface ButtonProps extends ComponentProps<'button'> {
  variant?: 'primary' | 'inverse' | 'quiet';
}

export function Button({
  variant = 'primary',
  type = 'button',
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={classNames('button', `button--${variant}`, className)}
      {...props}
    />
  );
}
