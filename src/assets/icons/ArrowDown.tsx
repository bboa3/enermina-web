import React from 'react';

interface Props extends React.ComponentProps<'svg'> {
}

const ArrowDownIcon: React.FC<Props> = ({ ...i }) => {
  return (
    <svg {...i} aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 9-7 7-7-7" />
    </svg>
  )
}

export default ArrowDownIcon;