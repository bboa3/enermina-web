export const navigation = [
  { name: 'Página Inicial', href: '/', current: true },
  { name: 'Notícias', href: '/noticias', current: false },
  { name: 'Podcasts', href: '/podcasts', current: false },
  { name: 'Fotografias', href: '/fotografias', current: false },
  { name: 'Projetos', href: '/projetos', current: false },
  { name: "Academia", href: '/academia', current: false },
]

export const accountNavigation = [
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

export const cartItems: CartItem[] = [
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