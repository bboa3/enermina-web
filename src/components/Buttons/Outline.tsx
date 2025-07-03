import { cx } from '@/styles/cx';
import Link from 'next/link';
import React from 'react';

interface OutlineButtonProps extends React.ComponentProps<'button'> {
  children: React.ReactNode;
}

type LinkProps = React.ComponentProps<typeof Link>;

interface OutlineButtonLinkProps extends LinkProps {
  children: React.ReactNode;
}

export const OutlineButton: React.FC<OutlineButtonProps> = ({ children, className, ...props }) => {
  return (
    <button
      {...props}
      className={cx("flex items-center justify-center w-full py-2.5 px-4 bg-white border border-primary-500 text-primary-500 font-semibold rounded-lg shadow hover:from-primary-600 hover:to-indigo-600 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-opacity-75", className)}
    >
      {children}
    </button>
  );
}

export const OutlineButtonLink: React.FC<OutlineButtonLinkProps> = ({ children, className, ...props }) => {
  return (
    <Link
      {...props}
      className={cx("flex items-center justify-center w-full py-2.5 px-4 bg-white border border-primary-500 text-primary-500 font-semibold rounded-lg shadow hover:from-primary-600 hover:to-indigo-600 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-opacity-75", className)}
    >
      {children}
    </Link>
  );
}