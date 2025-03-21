import React from 'react';

interface Props extends React.ComponentProps<'svg'> {
}

const CheckCircleIcon: React.FC<Props> = ({ ...i }) => {
  return (
    <svg {...i} aria-hidden="true" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" stroke='currentColor' clipRule="evenodd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M8 12L10.5347 14.2812C10.9662 14.6696 11.6366 14.6101 11.993 14.1519L16 9M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" />
    </svg>
  );
};

export default CheckCircleIcon