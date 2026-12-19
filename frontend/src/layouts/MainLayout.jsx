import { useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import { LayoutDashboard, CircleDot, Columns3 } from 'lucide-react'

const links = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/issues', label: 'Issues', icon: CircleDot },
  { path: '/board', label: 'Kanban board', icon: Columns3 },
]

export default function MainLayout() {
  const menu = useRef(null)
  const { pathname } = useLocation()
  const title = links.find(link => link.path === (pathname.replace(/\/$/, '') || '/'))?.label

  return <div className="min-h-screen bg-canvas text-ink **:focus-visible:outline-2 **:focus-visible:outline-offset-2 **:focus-visible:outline-primary">
    <title>{title} | DevTrack</title>
    <a href="#content" className="sr-only focus:fixed focus:not-sr-only focus:z-10 focus:bg-white focus:p-3">Skip to content</a>
    <aside className="fixed inset-y-0 hidden w-60 border-r border-line bg-surface lg:block"><Sidebar links={links} /></aside>
    <dialog ref={menu} id="menu" aria-label="Navigation" className="m-0 h-dvh max-h-none w-72 backdrop:bg-slate-950/40">
      <Sidebar links={links} close={() => menu.current.close()} />
    </dialog>
    <div className="lg:pl-60">
      <Navbar title={title} open={() => menu.current.showModal()} />
      <main id="content" tabIndex={-1} className="mx-auto max-w-7xl p-4 sm:p-8"><Outlet /></main>
    </div>
  </div>
}
