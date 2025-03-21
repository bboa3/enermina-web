import React from 'react';

interface Props extends React.ComponentProps<'svg'> {
}

const InformationIcon: React.FC<Props> = ({ ...i }) => {
  return (
    <svg  {...i} aria-hidden="true" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="7" r="1" fillRule="evenodd" fill='currentColor' clipRule="evenodd" />
      <path fillRule="evenodd" stroke='currentColor' clipRule="evenodd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M11 10H12V17M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" />
    </svg>
  );
};

export default InformationIcon

