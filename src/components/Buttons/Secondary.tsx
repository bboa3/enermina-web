import Link from 'next/link';
import React, { ElementType, forwardRef, ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  asChild?: boolean;
  as?: ElementType;
  disabled?: boolean;
  className?: string;
}


const baseClasses = "inline-flex min-w-[10rem] items-center justify-center rounded-lg font-semibold focus:outline-none transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

const SecondaryButton = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, href, onClick, asChild, as: Tag = 'button', disabled, className = '', ...rest }, ref) => {
    const buttonClasses =
      `${baseClasses} px-6 py-2.5 text-primary-600 hover:text-white bg-white border-2 border-primary-600 hover:bg-primary-600 ` +
      `active:bg-primary-100 focus:ring-2 focus:ring-primary-400 focus:ring-offset-2 shadow-sm ${className}`;

    if (disabled) {
      return (
        <button className={buttonClasses} disabled ref={ref} {...rest}>
          {children}
        </button>
      );
    }

    const content = asChild ? React.Children.only(children) : children;
    const Component = href ? Link : Tag;

    return (
      <Component
        href={href as string}
        onClick={onClick}
        className={buttonClasses}
        ref={ref as any}
        {...rest}
      >
        {content}
      </Component>
    );
  }
);

SecondaryButton.displayName = 'SecondaryButton';

export default SecondaryButton; 