import { SelectItem } from '@/@types/shared';
import React, { SelectHTMLAttributes } from 'react';

interface Props extends SelectHTMLAttributes<HTMLSelectElement> {
  id: string;
  label: string;
  error?: string;
  items: SelectItem[];
  actionLabel?: string;
}

const CustomSelect: React.FC<Props> = ({ label, actionLabel, error, id, items, ...i }) => {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-start mb-2 text-sm font-medium"
      >
        {label}
      </label>
      <select
        {...i}
        id={id}
        className="border text-sm rounded-xl block w-full p-2.5 bg-white border-black-300 placeholder-black-500 focus:outline-primary-400 focus:ring-primary-400 focus:border-primary-500"
        aria-invalid={!!error}
        aria-describedby={`${id}-error`}
      >
        <option value="" disabled selected hidden>
          {actionLabel || 'Selecione uma opção'}
        </option>
        {
          items.map(({ value, label: optionLabel }) => (
            <option key={value} value={value}>{optionLabel}</option>
          ))
        }
      </select>
      {error && <span id={`${id}-error`} className='h-5 mt-1 block text-sm text-red-500'>{error}</span>}
    </div>
  )
}

export default CustomSelect;