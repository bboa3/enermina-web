import AppleBrandIcon from '@/assets/icons/AppleBrandIcon';
import PlayStoreIcon from '@/assets/icons/PlayStoreIcon';
import { site } from '@/config/site';

const stores = [
  { label: 'Baixar no Google Play', href: site.stores.android, Icon: PlayStoreIcon },
  { label: 'Baixar na App Store', href: site.stores.ios, Icon: AppleBrandIcon },
];

const StoreButtons = () => (
  <div className="flex flex-col gap-3 sm:flex-row">
    {stores.filter(({ href }) => href).map(({ label, href, Icon }) => (
      <a
        key={label}
        href={href}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center rounded-lg bg-white px-5 py-3 font-semibold text-primary-950 shadow hover:bg-primary-50"
      >
        <Icon className="mr-2 h-5 w-5 shrink-0" />
        {label}
      </a>
    ))}
  </div>
);

export default StoreButtons;
