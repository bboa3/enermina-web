import Link from 'next/link';
import React, { ElementType, forwardRef, ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  asChild?: boolean;
  as?: ElementType;
}

const SecondaryButton = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, href, onClick, asChild, as: Tag = 'button', ...rest }, ref) => {
    const commonClasses = "flex items-center justify-center py-[0.590rem] px-4 bg-black-100/0 border border-primary-500 text-primary-500 font-semibold rounded-xl shadow hover:from-primary-600 hover:to-indigo-600 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-opacity-75";

    if (asChild && href) {
      return (
        <Link href={href} ref={ref as any} {...rest}>
          {React.Children.only(children)}
        </Link>
      );
    } else if (asChild) {
      return (
        <Tag onClick={onClick} ref={ref} className={commonClasses} {...rest}>
          {children}
        </Tag>
      );
    } else if (href) {
      return (
        <Link href={href} className={commonClasses} ref={ref as any} {...rest}>
          {children}
        </Link>
      );
    } else {
      return (
        <button onClick={onClick} className={commonClasses} ref={ref} {...rest}>
          {children}
        </button>
      );
    }
  }
);

SecondaryButton.displayName = 'SecondaryButton';

export default SecondaryButton; 