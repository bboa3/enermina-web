import React from 'react';

interface Props extends React.ComponentProps<'svg'> {
}

const DotsIcon: React.FC<Props> = ({ ...i }) => {
  return (
    <svg aria-hidden="true" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" {...i}>
      <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
    </svg>
  )
}

export default DotsIcon;