import React from 'react';

interface Props extends React.ComponentProps<'svg'> {
}

const RemoveCircleIcon: React.FC<Props> = ({ ...i }) => {
  return (
    <svg {...i} aria-hidden="true" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" stroke='currentColor' clipRule="evenodd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M14.8284 14.8284L9.17158 9.17158M9.17157 14.8284L14.8284 9.17158M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" />
    </svg>
  );
};

export default RemoveCircleIcon

