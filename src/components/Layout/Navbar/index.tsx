'use client';
import ArrowDownIcon from "@/assets/icons/ArrowDown";
import CartIcon from "@/assets/icons/Cart";
import MenuIcon from "@/assets/icons/Menu";
import UserIcon from "@/assets/icons/User";
import XIcon from "@/assets/icons/X";
import LogoImg from "@/assets/images/Logo";
import { accountNavigation, cartItems, navigation } from "@/utils/navigation";
import { formatToMZN } from "@/utils/number-formatter";
import { Dropdown, Navbar as FlowbiteNavbar } from 'flowbite-react';
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();

  return (
    <FlowbiteNavbar
      fluid
      rounded
      className="fixed top-0 z-50 bg-white/0 antialiased w-full"
    >
      <div className="max-w-screen-2xl w-full flex items-center justify-between px-2 mx-auto">
        <FlowbiteNavbar.Brand as={Link} href="/">
          <LogoImg className="block w-auto h-6 md:h-8" />
          <span className="self-center whitespace-nowrap text-base font-medium leading-none text-white ml-1">Enermina</span>
        </FlowbiteNavbar.Brand>

        <ul className="hidden lg:flex items-center justify-center gap-6 md:gap-8">
          {
            navigation.map((item, index) => (
              <li key={`menu-${index}`}>
                <Link
                  href={item.href}
                  className={`inline-flex items-center rounded-lg justify-center p-1.5 text-base font-normal text-white ${pathname === item.href
                    ? 'bg-black-100/0 hover:bg-black-100/10'
                    : 'bg-black-100/0 hover:bg-black-100/10'
                    }`}
                >
                  {item.name}
                </Link>
              </li>
            ))
          }
        </ul>

        <div className="flex lg:order-2">
          <Dropdown
            arrowIcon={false}
            inline
            label={
              <div className="inline-flex items-center rounded-lg justify-center p-2 hover:bg-black-100/10 text-base font-normal leading-none text-white">
                <CartIcon className="w-5 h-5 lg:me-1" />
                <span className="hidden sm:flex">Meu Carrinho</span>
                <ArrowDownIcon className="hidden sm:flex w-4 h-4 ms-1" />
              </div>
            }
            className="max-w-sm w-full overflow-hidden rounded-lg bg-white shadow-lg border-0"
          >
            <div className="w-full space-y-4 p-4">
              {cartItems.map(item => (
                <div key={item.id} className="grid grid-cols-2">
                  <div>
                    <Link href="#" className="text-sm font-semibold leading-none text-black-900 hover:underline">{item.name}</Link>
                    <p className="mt-0.5 text-sm font-normal text-black-500">{formatToMZN(item.price)}</p>
                  </div>

                  <div className="flex items-center justify-end gap-6">
                    <p className="text-sm font-normal leading-none text-black-500">Qtd: {item.quantity}</p>
                    <button type="button" className="p-0.5 rounded-full bg-red-600 hover:bg-red-700">
                      <XIcon className="w-2.5 h-2.5 text-white" />
                    </button>
                  </div>
                </div>
              ))}

              {cartItems.length > 0 && (
                <>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold leading-none text-black-900">Total</p>
                    <p className="text-sm font-semibold leading-none text-black-900">{formatToMZN(cartItems.reduce((total, item) => total + item.price * item.quantity, 0))}</p>
                  </div>
                  <Link href="#" title="" className="mb-2 me-2 inline-flex w-full items-center justify-center rounded-lg bg-primary-700 px-5 py-2.5 text-base font-normal text-white hover:bg-primary-800 focus:outline-none focus:ring-4 focus:ring-primary-300" role="button">Proceder ao checkout</Link>
                </>
              )}
            </div>
          </Dropdown>

          <Dropdown
            arrowIcon={false}
            inline
            label={
              <div className="inline-flex items-center rounded-lg justify-center p-2 hover:bg-black-100/10 text-base font-normal leading-none text-white">
                <UserIcon className="w-4 h-4 lg:me-1" />
                Conta
                <ArrowDownIcon className="w-4 h-4 ms-1" />
              </div>
            }
            className="w-56 bg-white shadow-lg rounded-lg border-0"
          >
            <div className="divide-y divide-black-100">
              <ul className="p-2 text-base font-normal text-black-900">
                {
                  accountNavigation.map(item => (
                    <li key={item.href}>
                      <Link href='#' title="" className="inline-flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-black-100">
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
          </Dropdown>

          <FlowbiteNavbar.Toggle barIcon={MenuIcon} className="inline-flex lg:hidden items-center justify-center hover:bg-black-100/20 rounded-md p-0 text-white" />
        </div>
      </div>

      <FlowbiteNavbar.Collapse className="lg:hidden bg-white p-4 border-0 rounded-lg space-y-3">
        {navigation.map((item, index) => (
          <FlowbiteNavbar.Link
            key={`mobile-menu-${index}`}
            as={Link}
            href="#"
            active={pathname === item.href}
            className='text-black-900 text-base font-normal hover:text-black-800'
          >
            {item.name}
          </FlowbiteNavbar.Link>
        ))}
      </FlowbiteNavbar.Collapse>
    </FlowbiteNavbar>
  )
}

export default Navbar;
