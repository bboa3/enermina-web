import React from 'react';
import Link, { LinkProps } from 'next/link';

interface PrimaryButtonProps extends React.ComponentProps<'button'> {
  children: React.ReactNode;
}

interface PrimaryButtonLinkProps extends LinkProps {
  children: React.ReactNode;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({ children, ...props }) => {
  return (
    <button
      {...props}
      className="flex items-center justify-center w-full py-2.5 px-4 bg-gradient-to-r from-primary-500 to-indigo-500 text-white font-semibold rounded-xl shadow hover:from-primary-600 hover:to-indigo-600 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-opacity-75"
    >
      {children}
    </button>
  );
}

export const PrimaryButtonLink: React.FC<PrimaryButtonLinkProps> = ({ children, ...props }) => {
  return (
    <Link
      {...props}
      className='w-full flex items-center justify-center py-2.5 px-4 bg-gradient-to-r from-primary-500 to-indigo-500 text-white font-semibold rounded-xl shadow hover:from-primary-600 hover:to-indigo-600 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-opacity-75'
    >
      {children}
    </Link>
  );
}