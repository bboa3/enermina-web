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

const PrimaryButton = forwardRef<HTMLButtonElement, ButtonProps>(({ children, href, onClick, asChild, as: Tag = 'button', disabled, className = '', ...rest }, ref) => {
  const buttonClasses =
    `${baseClasses} px-6 py-3 text-white bg-primary-600 hover:bg-primary-700 active:bg-primary-700 ` +
    `focus:ring-2 focus:ring-primary-400 focus:ring-offset-2 shadow-sm ${className}`;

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


PrimaryButton.displayName = 'PrimaryButton';

export default PrimaryButton;
