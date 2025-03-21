import FileUploadIcon from '@/assets/icons/FileUpload';
import React, { InputHTMLAttributes } from 'react';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  id: string
  accept: string
  acceptLabel: string
  label: string
  actionLabel?: string
  error?: string
}

const FileInput: React.FC<Props> = ({ label, error, id, value, accept, acceptLabel, actionLabel, ...i }) => {
  return (
    <div className="flex flex-col items-start justify-center h-full w-full">
      <label htmlFor={id} className="flex flex-col items-center justify-center w-full h-full border-2 border-primary-400 border-dashed rounded-lg cursor-pointer bg-primary-50 hover:bg-primary-100">
        <div className="flex flex-col items-center justify-center px-2 pt-5 pb-6">
          <FileUploadIcon className="w-8 h-8 mb-4 text-primary-400" />
          <p className="mb-2 text-sm text-primary-500 ">
            <span className="font-semibold">
              {actionLabel || 'Clique para carregar'}
            </span>
          </p>
          <p className="text-xs text-primary-500">{acceptLabel}</p>
        </div>
        <input
          name={id}
          id={id}
          value={value}
          type="file"
          accept={accept}
          className="hidden"
          {...i}
        />
      </label>
      {error && <span className='h-5 mt-1 block text-sm text-red-500'>{error}</span>}
    </div>
  )
}

export default FileInput;