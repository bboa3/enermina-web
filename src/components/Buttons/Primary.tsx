import Link from 'next/link';
import React, { ElementType, forwardRef, ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  asChild?: boolean;
  as?: ElementType;
}

const PrimaryButton = forwardRef<HTMLButtonElement, ButtonProps>(({ children, href, onClick, asChild, as: Tag = 'button', ...rest }, ref) => {
  const commonClasses = "flex items-center justify-center py-2.5 px-4 bg-primary-500 text-white font-semibold rounded-xl shadow bg-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-opacity-75"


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

PrimaryButton.displayName = 'PrimaryButton';


export default PrimaryButton;
