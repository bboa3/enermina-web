import { InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  id: string
  error?: string
}

const Checkbox: React.FC<Props> = ({ id, label, error, ...i }) => {
  return (
    <div className="flex items-center">
      <input id={id} name={id} type="checkbox" className="w-[1.10rem] h-[1.10rem] bg-primary-100 border-primary-400 rounded-md text-primary-500 focus:outline-primary-400 focus:ring-primary-400 focus:ring-2" {...i} />
      <label htmlFor={id} className="block ml-1 text-sm font-medium">{label}</label>
      {error && <span className='h-5 block text-start text-sm text-red-500'>{error}</span>}
    </div>
  )
}

export default Checkbox;