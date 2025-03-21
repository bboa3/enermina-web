import SearchIcon from '@/assets/icons/Search'
import React from 'react'

const SearchForm: React.FC = () => {
  return (
    <form className="flex-1 flex items-center max-w-sm">
      <label className="sr-only">Search</label>
      <div className="w-full">
        <input type="text" id="simple-search" className="bg-zinc-50 border border-zinc-300 text-zinc-900 text-sm rounded-full focus:outline-primary-400 focus:ring-primary-500 focus:border-primary-500 block w-full ps-8 p-2.5" placeholder="Pesquisar um pedido..." required />
      </div>
      <button type="submit" className="p-3 ms-2 text-sm font-medium text-white bg-primary-700 rounded-full border border-primary-700 hover:bg-primary-800 focus:ring-4 focus:outline-none focus:ring-primary-300">
        <SearchIcon className="w-4 h-4" color="currentColor" />
        <span className="sr-only">Search</span>
      </button>
    </form>
  )
}

export default SearchForm