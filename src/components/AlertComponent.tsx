import CheckCircleIcon from '@/assets/icons/CheckCircle';
import InformationIcon from '@/assets/icons/Information';
import RemoveCircleIcon from '@/assets/icons/RemoveCircle';
import WarningIcon from '@/assets/icons/Warning';
import XIcon from '@/assets/icons/X';
import { useAlert } from '@/Context/AlertContext';

const alertStyles = {
  success: {
    container: 'bg-green-600 text-white',
    Icon: CheckCircleIcon,
  },
  error: {
    container: 'bg-red-600 text-white',
    Icon: RemoveCircleIcon,
  },
  warning: {
    container: 'bg-amber-600 text-white',
    Icon: WarningIcon,
  },
  info: {
    container: 'bg-indigo-600 text-white',
    Icon: InformationIcon
  },
};

const AlertComponent = () => {
  const { alerts, clearAlert } = useAlert();
  if (alerts.length === 0) return null;

  return (
    <div className={'absolute top-0 left-0 right-0 w-full h-0 bg-black-950 bg-opacity-10 z-50 flex justify-start flex-col items-center pt-8'}>
      {/* Modal Content */}
      {alerts.map((alert) => {
        const { container, Icon } = alertStyles[alert.type] || alertStyles.info;

        return (
          <div key={alert.id} className={`rounded-[1rem] shadow-md ${container} py-2 px-7 m-4  max-w-6xl w-full flex items-center relative`}>
            <div className="mr-3">
              <Icon className="w-5 h-5" />
            </div>
            <div className="w-full flex justify-start px-2">
              <p className="my-3 text-center">{alert.message}</p>
            </div>
            <button onClick={() => clearAlert(alert.id)} type="button" className="ml-3">
              <span className="sr-only">Close modal</span>
              <XIcon className="w-5 h-5" />
            </button>
          </div>
        )
      })}
    </div>
  );
};

export default AlertComponent;