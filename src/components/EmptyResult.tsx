import PrimaryButton from '@/components/Buttons/Primary';
import Link from 'next/link';
import React from 'react';

interface EmptyResultProps {
  title?: string;
  message?: string;
}

interface EmptySearchResult extends EmptyResultProps {
  callToAction: string;
  href: string;
}

export const EmptySearchResult: React.FC<EmptySearchResult> = ({ title, message, callToAction, href }) => {
  return (
    <div className='w-full h-full flex flex-col justify-center items-center'>
      <EmptyResult title={title} message={message} />
      <div className='w-48'>
        <PrimaryButton as={Link} href={href}>{callToAction}</PrimaryButton>
      </div>
    </div>
  )
}

export const EmptyResult: React.FC<EmptyResultProps> = ({ title, message }) => {
  return (
    <div className='w-full flex flex-col justify-center items-center'>
      <div className='w-56 h-56 -mt-4 flex justify-center items-center'>
        <h5 className='font-bold text-8xl'>404</h5>
      </div>
      <div className='py-4'>
        {title && <p className='font-bold text-4xl text-center mb-2'>{title}</p>}
        {message && <p className='text-center'>{message}</p>}
      </div>
    </div>
  )
}