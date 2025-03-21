import { colors } from '@/styles/colors';
import React, { useEffect, useRef } from 'react';
import { FourSquare } from 'react-loading-indicators';

export const LoadingIndicator: React.FC = () => {
  return (
    <div className="flex items-center justify-center h-full w-full bg-white p-8">
      <div className="w-24 h-24 items-center justify-center">
        <FourSquare
          color={colors.PRIMARY}
          size="medium"
          text=""
          textColor=""
        />
      </div>
    </div>
  );
};

interface Props {
  isModalOpen: boolean;
  closeModal?: () => void;
}

const LoadingIndicatorModal: React.FC<Props> = ({ isModalOpen, closeModal }) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!closeModal) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        closeModal();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [closeModal]);

  return (
    <div className={`fixed w-full h-full inset-0 bg-black bg-opacity-80 z-50 flex justify-center items-center ${isModalOpen ? 'flex' : 'hidden'}`}>
      <div ref={modalRef} className="w-full h-full flex  items-center justify-center">
        <LoadingIndicator />
      </div>
    </div>
  );
};

export default LoadingIndicatorModal;
