import React, { TextareaHTMLAttributes } from 'react';

interface Props extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string
  label: string
  error?: string
}

const CustomTextarea: React.FC<Props> = ({ label, error, id, ...i }) => {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-start mb-2 text-sm font-medium"
      >
        {label}
      </label>
      <textarea
        id={id}
        name={id}
        className="border text-sm rounded-xl block w-full p-2.5 bg-white border-black-300 placeholder-black-500 focus:outline-primary-400 focus:ring-primary-400 focus:border-primary-500"
        {...i}
      />
      {error && <span className='h-5 block text-sm text-red-500'>{error}</span>}
    </div>
  )
}

export default CustomTextarea;