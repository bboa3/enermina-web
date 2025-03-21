import CustomInput from '@/components/Form/CustomInput';
import React, { KeyboardEvent, useState } from 'react';

interface MultiItemsInputProps {
  id: string;
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  error?: string;
}

const MultiItemsInput: React.FC<MultiItemsInputProps> = ({ id, label, items, onChange, error }) => {
  const [inputValue, setInputValue] = useState('');

  const handleAddItem = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' || event.key === ',') {
      event.preventDefault();
      const newItem = inputValue.trim();

      if (newItem && !items.includes(newItem)) {
        onChange([...items, newItem]);
        setInputValue('');
      }
    }
  };

  const handleRemoveItem = (itemToRemove: string) => {
    onChange(items.filter((item) => item !== itemToRemove));
  };

  return (
    <div>
      <label htmlFor={id} className="block text-start mb-2 text-sm font-medium">
        {label}
      </label>
      <div className="w-full relative">
        <CustomInput
          id={id}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleAddItem}
          placeholder="Type an item and press Enter"
          error={error} label={''} />
      </div>
      {items.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {items.map((item) => (
            <div key={item} className="flex items-center bg-gray-200 rounded-full px-3 py-1">
              <span className="text-sm">{item}</span>
              <button
                type="button"
                className="ml-2 text-red-500 focus:outline-none"
                onClick={() => handleRemoveItem(item)}
              >
                &times;
              </button>
            </div>
          ))}
        </div>
      )}
      {error && <span className="h-5 block text-start text-sm text-red-500">{error}</span>}
    </div>
  );
};

export default MultiItemsInput;
