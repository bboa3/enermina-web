import XIcon from "@/assets/icons/X";
import { colors } from "@/styles/colors";
import Multiselect from 'multiselect-react-dropdown';

interface Props {
  id: string
  label: string
  error?: string
  items: any[];
  selectedValues?: any[];
  displayValue: string;
  onChange: (selectedList: any[]) => void;
  placeholder?: string;
}

const CustomMultiselect: React.FC<Props> = ({ label, error, id, onChange, placeholder, items, selectedValues, displayValue }) => {
  return (
    <div>
      <label htmlFor={id} className="block text-start mb-2 text-sm font-medium" >{label}</label>
      <Multiselect
        options={items}
        onSelect={onChange}
        onRemove={onChange}
        displayValue={displayValue}
        emptyRecordMsg="Nenhum item encontrado"
        id="curati_multiselect"
        showCheckbox={true}
        selectedValues={selectedValues}
        placeholder={placeholder}
        customCloseIcon={<XIcon className="w-4 h-4 text-white ml-0.5" />}
        selectedValueDecorator={(item) => <span className="text-white font-medium text-sm">{item}</span>}
        style={{
          chips: {
            background: colors.PRIMARY,
            border: 'none',
            color: '#fff',
            borderRadius: '9999px', // Full rounded
            padding: '0.25rem 0.75rem',
            margin: '0.125rem',
          },
          searchBox: {
            border: '1px solid ' + colors.BLACK2,
            borderRadius: '1rem',
            padding: '0rem',
            fontSize: '0.875rem', // Matches 'text-sm'
            color: colors.BLACK2,
            background: colors.WHITE,
          },
          optionContainer: {
            background: colors.WHITE,
            padding: '0.5rem',
            color: colors.WHITE,
            borderRadius: '1rem',
            overflow: 'hidden',
          },
        }}
      />
      {error && <span className='h-5 block text-sm text-red-500'>{error}</span>}
    </div>
  )
}

export default CustomMultiselect