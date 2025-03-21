import logoWhiteImg from '@/assets/images/logo.webp';
import Image from 'next/image';
import React, { ComponentProps } from 'react';

interface Props extends ComponentProps<'div'> {
}

const LogoImg: React.FC<Props> = ({ ...i }) => {
  return (
    <div {...i}>
      <Image
        width={500}
        height={500}
        className="w-full h-full object-cover"
        src={logoWhiteImg} alt="Enermina"
      />
    </div>
  );
};

export default LogoImg