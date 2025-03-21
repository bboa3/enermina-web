'use client';

import ArrowDownIcon from "@/assets/icons/ArrowDown";
import CartIcon from "@/assets/icons/Cart";
import MenuIcon from "@/assets/icons/Menu";
import UserIcon from "@/assets/icons/User";
import XIcon from "@/assets/icons/X";
import LogoImg from "@/assets/images/Logo";
import { formatToMZN } from "@/utils/number-formatter";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { name: 'Página Inicial', href: '/', current: true },
  { name: 'Notícias', href: '/noticias', current: false },
  { name: 'Podcasts', href: '/podcasts', current: false },
  { name: 'Fotografias', href: '/fotografias', current: false },
  { name: 'Projetos', href: '/projetos', current: false },
  { name: "Academia", href: '/academia', current: false },
]

const accountNavigation = [
  { name: 'Minha Conta', href: '/conta' },
  { name: 'Meus Pedidos', href: '/pedidos' },
  { name: 'Favoritos', href: '/favoritos' },
  { name: 'Ajuda', href: '/ajuda' },
]

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
}

const cartItems: CartItem[] = [
  {
    id: '1',
    name: 'Apple iPhone 15',
    price: 499,
    quantity: 1
  },
  {
    id: '2',
    name: 'Apple iPad Air',
    price: 799,
    quantity: 1
  },
  {
    id: '3',
    name: 'Apple Watch Series 8',
    price: 399,
    quantity: 1
  },
  {
    id: '4',
    name: 'Apple Watch Series 9',
    price: 599,
    quantity: 1
  },
  {
    id: '5',
    name: 'Apple Macbook Air',
    price: 799,
    quantity: 1
  }
]

interface Props {
}

const Navbar: React.FC<Props> = () => {
  const pathname = usePathname();

  return (
    <nav className="bg-white antialiased">
      <div className="max-w-screen-xl px-4 mx-auto 2xl:px-0 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="shrink-0">
              <Link href="/">
                <LogoImg className="block w-auto h-7 md:h-9" />
              </Link>
            </div>
            <ul className="hidden lg:flex items-center justify-start gap-6 md:gap-8 py-3 sm:justify-center">
              {
                navigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`flex text-base font-normal ${pathname === item.href
                        ? 'text-black-950'
                        : 'text-black-900 hover:text-black-600'
                        }`}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))
              }
            </ul>
          </div>

          <div className="flex items-center lg:space-x-2">
            <button id="myCartDropdownButton1" data-dropdown-toggle="myCartDropdown1" type="button" className="inline-flex items-center rounded-lg justify-center p-2 hover:bg-black-100 text-base font-normal leading-none text-black-900">
              <span className="sr-only">Carinho</span>
              <CartIcon className="w-5 h-5 lg:me-1" />
              <span className="hidden sm:flex">Meu Carinho</span>
              <ArrowDownIcon className="hidden sm:flex w-4 h-4 text-black-900 ms-1" />
            </button>
            <div id="myCartDropdown1" className="hidden z-10 mx-auto max-w-sm space-y-4 overflow-hidden rounded-lg bg-white p-4 antialiased shadow-lg">
              {
                cartItems.map(item => (
                  <div key={item.id} className="grid grid-cols-2">
                    <div>
                      <Link href="#" className="truncate text-sm font-semibold leading-none text-black-900 hover:underline">{item.name}</Link>
                      <p className="mt-0.5 truncate text-sm font-normal text-black-500">{formatToMZN(item.price)}</p>
                    </div>

                    <div className="flex items-center justify-end gap-6">
                      <p className="text-sm font-normal leading-none text-black-500">Qtd: {item.quantity}</p>
                      <button data-tooltip-target="tooltipRemoveItem1a" type="button" className="p-0.5 rounded-full bg-red-600 hover:bg-red-700">
                        <span className="sr-only"> Remover </span>
                        <XIcon className="w-2.5 h-2.5 text-white" />
                      </button>
                      <div id="tooltipRemoveItem1a" role="tooltip" className="tooltip invisible absolute z-10 inline-block rounded-lg bg-black-900 px-3 py-2 text-base font-normal text-white opacity-0 shadow-sm transition-opacity duration-300">
                        Remover item
                        <div className="tooltip-arrow" data-popper-arrow></div>
                      </div>
                    </div>
                  </div>
                ))
              }
              <Link href="#" title="" className="mb-2 me-2 inline-flex w-full items-center justify-center rounded-lg bg-primary-700 px-5 py-2.5 text-base font-normal text-white hover:bg-primary-800 focus:outline-none focus:ring-4 focus:ring-primary-300" role="button">Proceder ao checkout</Link>
            </div>

            <button id="userDropdownButton1" data-dropdown-toggle="userDropdown1" type="button" className="inline-flex items-center rounded-lg justify-center p-2 hover:bg-black-100 text-base font-normal leading-none text-black-900">
              <UserIcon className="w-4 h-4 lg:me-1" />
              Conta
              <ArrowDownIcon className="w-4 h-4 text-black-900 ms-1" />
            </button>

            <div id="userDropdown1" className="hidden z-10 w-56 divide-y divide-black-100 overflow-hidden overflow-y-auto rounded-lg bg-white antialiased shadow">
              <ul className="p-2 text-start text-base font-normal text-black-900">
                {
                  accountNavigation.map(item => (
                    <li key={item.href}>
                      <Link href={item.href} title="" className="inline-flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-black-100">
                        {item.name}
                      </Link>
                    </li>
                  ))
                }
              </ul>

              <div className="p-2 text-base font-normal text-black-900">
                <Link href="#" title="" className="inline-flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-black-100">Sign Out</Link>
              </div>
            </div>

            <button type="button" data-collapse-toggle="ecommerce-navbar-menu-1" aria-controls="ecommerce-navbar-menu-1" aria-expanded="false" className="inline-flex lg:hidden items-center justify-center hover:bg-black-100 rounded-md p-2 text-black-900">
              <span className="sr-only">
                Abrir menu
              </span>
              <MenuIcon className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div id="ecommerce-navbar-menu-1" className="bg-black-50 border border-black-200 rounded-lg py-3 hidden px-4 mt-4">
          <ul className="text-black-900 text-base font-normal space-y-3">
            {
              navigation.map(item => (
                <li key={item.href}>
                  <Link href={item.href} title="" className="hover:">
                    {item.name}
                  </Link>
                </li>
              ))
            }
          </ul>
        </div>
      </div>
    </nav >
  )
}

export default Navbar
