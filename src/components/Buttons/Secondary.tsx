import { cx } from '@/styles/cx';
import Link from 'next/link';
import React from 'react';

interface SecondaryButtonProps extends React.ComponentProps<'button'> {
  children: React.ReactNode;
}

type LinkProps = React.ComponentProps<typeof Link>;

interface SecondaryButtonLinkProps extends LinkProps {
  children: React.ReactNode;
}

export const SecondaryButton: React.FC<SecondaryButtonProps> = ({ children, className, ...props }) => {
  return (
    <button
      {...props}
      className={cx('flex items-center justify-center w-full py-2.5 px-4 bg-primary-50 text-primary-600 font-semibold rounded-lg shadow hover:bg-primary-100 focus:outline-none focus:ring-2 focus:ring-Secondary-400 focus:ring-opacity-75', className)}
    >
      {children}
    </button>
  );
}

export const SecondaryButtonLink: React.FC<SecondaryButtonLinkProps> = ({ children, className, ...props }) => {
  return (
    <Link
      {...props}
      className={cx('w-full flex items-center justify-center py-2.5 px-4 bg-primary-50 text-primary-600 font-semibold rounded-lg shadow hover:bg-primary-100 focus:outline-none focus:ring-2 focus:ring-Secondary-400 focus:ring-opacity-75', className)}
    >
      {children}
    </Link>
  );
}