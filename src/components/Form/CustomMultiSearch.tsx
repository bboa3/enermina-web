import React from 'react';
import Select from 'react-select';

interface Props {
  id: string;
  label: string;
  error?: string;
  items: any[];
  selectedValue?: any;
  displayValue: string;
  optionValue: string;
  onChange: (selectedItem: any) => void;
  placeholder?: string;
}

const CustomMultiSearch: React.FC<Props> = ({
  label,
  error,
  id,
  onChange,
  placeholder,
  items,
  selectedValue,
  optionValue,
  displayValue,
}) => {
  const handleChange = (selectedOption: any) => {
    onChange(selectedOption ? [selectedOption] : []);
  };

  const customStyles = {
    control: (provided: any) => ({
      ...provided,
      border: '1px solid #030712',
      borderRadius: '3rem',
      padding: '0.125rem',
      fontSize: '0.875rem',
      color: '#1f2937',
      background: '#fff',
    }),
    option: (provided: any) => ({
      ...provided,
      color: '#1f2937',
    }),
    singleValue: (provided: any) => ({
      ...provided,
      color: '#030712',
    }),
  };

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-start mb-2 text-sm font-medium"
      >
        {label}
      </label>
      <Select
        options={items}
        getOptionLabel={(option) => option[displayValue]}
        getOptionValue={(option) => option[optionValue]}
        onChange={handleChange}
        value={selectedValue}
        placeholder={placeholder}
        styles={customStyles}
      />
      {error && <span className='h-5 block text-sm text-red-500'>{error}</span>}
    </div>
  );
};

export default CustomMultiSearch;
