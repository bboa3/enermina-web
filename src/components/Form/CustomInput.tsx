import React, { InputHTMLAttributes } from 'react';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  id: string
  label: string
  error?: string
  RightIcon?: React.ReactNode
}

const CustomInput: React.FC<Props> = ({ label, error, RightIcon, id, value, ...i }) => {

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-start mb-2 text-sm font-medium"
      >
        {label}
      </label>
      <div className='w-full relative'>
        <input
          name={id}
          id={id}
          value={value}
          className="border text-sm rounded-xl block w-full px-4 py-2.5 bg-white border-black-300 placeholder-black-500 focus:outline-primary-400 focus:ring-primary-400 focus:border-primary-500"
          {...i}
        />
        {RightIcon && RightIcon}
      </div>
      {error && <span className='h-5 block text-start text-sm text-red-500'>{error}</span>}
    </div>
  )
}

export default CustomInput;