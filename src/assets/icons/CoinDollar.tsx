import React from 'react';

interface Props extends React.ComponentProps<'svg'> {
}

const CoinDollarIcon: React.FC<Props> = ({ ...i }) => {
  return (
    <svg {...i} aria-hidden="true" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <circle fillRule="evenodd" stroke='currentColor' clipRule="evenodd" cx="12" cy="12" r="10" strokeWidth="1.5" />
      <path fillRule="evenodd" stroke='currentColor' clipRule="evenodd" d="M14 10C14 8.89543 13.1046 8 12 8C10.8954 8 10 8.89543 10 10C10 11.1046 10.8954 12 12 12" strokeWidth="1.5" strokeLinecap="round" />
      <path fillRule="evenodd" stroke='currentColor' clipRule="evenodd" d="M12 12C13.1046 12 14 12.8954 14 14C14 15.1046 13.1046 16 12 16C10.8954 16 10 15.1046 10 14" strokeWidth="1.5" strokeLinecap="round" />
      <path fillRule="evenodd" stroke='currentColor' clipRule="evenodd" d="M12 6.5V8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path fillRule="evenodd" stroke='currentColor' clipRule="evenodd" d="M12 16V17.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default CoinDollarIcon;