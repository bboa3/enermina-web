import { cx } from '@/styles/cx';
import Link from 'next/link';
import React from 'react';

interface PrimaryButtonProps extends React.ComponentProps<'button'> {
  children: React.ReactNode;
}

type LinkProps = React.ComponentProps<typeof Link>;

interface PrimaryButtonLinkProps extends LinkProps {
  children: React.ReactNode;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({ children, className, ...props }) => {
  return (
    <button
      {...props}
      className={cx('flex items-center justify-center w-full py-2.5 px-4 bg-primary-500 text-white font-semibold rounded-lg shadow hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-opacity-75', className)}
    >
      {children}
    </button>
  );
}

export const PrimaryButtonLink: React.FC<PrimaryButtonLinkProps> = ({ children, className, ...props }) => {
  return (
    <Link
      {...props}
      className={cx('w-full flex items-center justify-center py-2.5 px-4 bg-primary-500 text-white font-semibold rounded-lg shadow hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-opacity-75', className)}
    >
      {children}
    </Link>
  );
}