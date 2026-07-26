import { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  FiGrid, FiPackage, FiShoppingBag, FiUsers, FiLogOut, FiExternalLink, FiMail, FiMenu, FiX
} from 'react-icons/fi'

const navItems = [
  { to: '/', label: 'Dashboard', icon: FiGrid, end: true },
  { to: '/products', label: 'Products', icon: FiPackage, end: false },
  { to: '/orders', label: 'Orders', icon: FiShoppingBag, end: false },
  { to: '/messages', label: 'Messages', icon: FiMail, end: false },
  { to: '/users', label: 'Users', icon: FiUsers, end: false },
]

export default function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = () => { logout(); navigate('/login') }

  return (
    <div className="flex h-screen bg-[#f7f7f5] overflow-hidden">
      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-14 bg-sidebar flex items-center justify-between px-4 z-30">
        <p className="font-display text-sm font-light text-white tracking-widest">
          NaijaStyle <span className="text-gold">Atelier</span>
        </p>
        <button onClick={() => setSidebarOpen(true)} className="text-white p-1" aria-label="Open menu">
          <FiMenu size={22} />
        </button>
      </div>

      {/* Mobile overlay backdrop */}
      {sidebarOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        w-64 md:w-56 bg-sidebar flex flex-col shrink-0
        fixed md:static inset-y-0 left-0 z-50
        transform transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0
      `}>
        {/* Brand */}
        <div className="px-6 py-7 border-b border-white/5 flex items-center justify-between">
          <div>
            <p className="font-display text-lg font-light text-white tracking-widest leading-tight">
              NaijaStyle<br /><span className="text-gold">Atelier</span>
            </p>
            <p className="text-gray-600 text-[10px] tracking-widest uppercase mt-1">Admin Panel</p>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden text-gray-400 hover:text-white p-1" aria-label="Close menu">
            <FiX size={20} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-5 flex flex-col gap-1">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to} to={to} end={end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                  isActive
                    ? 'bg-white/10 text-white font-medium'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`
              }
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Bottom */}
        <div className="px-3 py-5 border-t border-white/5 flex flex-col gap-2">
          <a
            href="https://naijastyle-atelier-frontend.onrender.com/" target="_blank" rel="noreferrer"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-xs text-gray-500 hover:text-white transition-colors"
          >
            <FiExternalLink size={14} /> View Store
          </a>
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-7 h-7 rounded-full bg-gold flex items-center justify-center text-black text-xs font-bold shrink-0">
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs font-medium truncate">{user?.name}</p>
              <p className="text-gray-500 text-[10px] truncate">{user?.email}</p>
            </div>
            <button onClick={handleLogout} className="text-gray-500 hover:text-red-400 transition-colors" title="Logout">
              <FiLogOut size={14} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto pt-14 md:pt-0">
        <Outlet />
      </main>
    </div>
  )
}

