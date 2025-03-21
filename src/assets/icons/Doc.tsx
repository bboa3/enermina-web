import React from 'react';

interface Props extends React.ComponentProps<'svg'> {
}

const DocIcon: React.FC<Props> = ({ ...i }) => {
  return (
    <svg {...i} aria-hidden="true" fill="none" viewBox="0 0 22 22" xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" stroke='currentColor' clipRule="evenodd" strokeWidth="2" d="M5 21C6.86748 21 8.43606 19.7202 8.87657 17.9899C9.01283 17.4547 9.44771 17 10 17H17M5 21C2.79086 21 1 19.2091 1 17V4C1 2.34315 2.34315 1 4 1H14C15.6569 1 17 2.34315 17 4V17M5 21H17C18.8675 21 20.4361 19.7202 20.8766 17.9899C21.0128 17.4547 20.5523 17 20 17H17M13 6H5M9 11H5" strokeLinecap="round" />
    </svg>
  )
}

export default DocIcon;