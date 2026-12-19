import { Menu } from 'lucide-react'

export default function Navbar({ title, open }) {
  return <header className="flex h-20 items-center gap-3 border-b border-line bg-surface px-4 sm:px-8">
    <button onClick={open} aria-label="Open navigation" aria-haspopup="dialog" aria-controls="menu" className="p-2 lg:hidden"><Menu /></button>
    <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
  </header>
}
