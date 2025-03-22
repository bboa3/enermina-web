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
    name: 'Livro - Conteúdo Local',
    price: 499,
    quantity: 1
  },
  {
    id: '2',
    name: 'Documento 3 em 1',
    price: 799,
    quantity: 1
  },
  {
    id: '3',
    name: 'Ebook - Moçambique na mão',
    price: 399,
    quantity: 1
  },
  {
    id: '4',
    name: 'Economia - Moçambique na mão',
    price: 599,
    quantity: 1
  }
]