import React from 'react';
import Link, { LinkProps } from 'next/link';

interface OutlineButtonProps extends React.ComponentProps<'button'> {
  children: React.ReactNode;
}

interface OutlineButtonLinkProps extends LinkProps {
  children: React.ReactNode;
}

export const OutlineButton: React.FC<OutlineButtonProps> = ({ children, ...props }) => {
  return (
    <button
      {...props}
      className="flex items-center justify-center w-full py-2.5 px-4 bg-white border border-primary-500 text-primary-500 font-semibold rounded-xl shadow hover:from-primary-600 hover:to-indigo-600 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-opacity-75"
    >
      {children}
    </button>
  );
}

export const OutlineButtonLink: React.FC<OutlineButtonLinkProps> = ({ children, ...props }) => {
  return (
    <Link
      {...props}
      className="flex items-center justify-center w-full py-2.5 px-4 bg-white border border-primary-500 text-primary-500 font-semibold rounded-xl shadow hover:from-primary-600 hover:to-indigo-600 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-opacity-75"
    >
      {children}
    </Link>
  );
}