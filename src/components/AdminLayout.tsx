import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Package,
  Users,
  Settings,
  LogOut,
  Search,
  Bell,
  Menu,
  X,
  Printer,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
const navItems = [
  {
    name: 'Dashboard',
    path: '/admin',
    icon: LayoutDashboard,
    exact: true,
  },
  {
    name: 'Orders',
    path: '/admin/orders',
    icon: Package,
  },
  {
    name: 'Users',
    path: '/admin/users',
    icon: Users,
  },
  {
    name: 'Settings',
    path: '/admin/settings',
    icon: Settings,
  },
]
export function AdminLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation()
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const isActive = (path: string, exact?: boolean) =>
    exact ? location.pathname === path : location.pathname.startsWith(path)
  const SidebarContent = () => (
    <>
      <div className="px-6 py-6 border-b border-slate-100">
        <Link to="/admin" className="flex items-center gap-2.5 group">
          <div className="bg-gradient-brand p-2 rounded-xl shadow-soft">
            <Printer className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-bold text-lg tracking-tight text-slate-900 block leading-tight">
              Printly
            </span>
            <span className="text-[10px] font-bold text-brand-500 uppercase tracking-widest">
              Admin
            </span>
          </div>
        </Link>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1">
        <p className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Workspace
        </p>
        {navItems.map((item) => {
          const active = isActive(item.path, item.exact)
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsMobileOpen(false)}
              className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${active ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
            >
              {active && (
                <motion.div
                  layoutId="admin-active-pill"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-brand-500 rounded-r-full"
                />
              )}
              <item.icon
                className={`w-5 h-5 ${active ? 'text-brand-500' : 'text-slate-400'}`}
              />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="flex items-center gap-3 p-2 rounded-2xl">
          <div className="w-10 h-10 rounded-full bg-gradient-brand p-0.5">
            <div className="w-full h-full rounded-full bg-white overflow-hidden">
              <img
                src="https://api.dicebear.com/7.x/notionists/svg?seed=Admin&backgroundColor=transparent"
                alt="Admin"
                className="w-full h-full"
              />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-slate-900 truncate">
              Riley Chen
            </p>
            <p className="text-xs text-slate-500 truncate">Shop Owner</p>
          </div>
          <button
            className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
            title="Sign out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </>
  )
  return (
    <div className="min-h-screen bg-slate-50/60 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 bg-white border-r border-slate-100 flex-col fixed inset-y-0 left-0 z-30">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.aside
              initial={{
                x: '-100%',
              }}
              animate={{
                x: 0,
              }}
              exit={{
                x: '-100%',
              }}
              transition={{
                type: 'spring',
                damping: 25,
                stiffness: 200,
              }}
              className="fixed inset-y-0 left-0 w-72 bg-white z-50 flex flex-col lg:hidden"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 lg:ml-64 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-slate-100">
          <div className="flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-16">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <button
                onClick={() => setIsMobileOpen(true)}
                className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
              >
                <Menu className="w-5 h-5" />
              </button>

              <div className="relative max-w-md w-full hidden sm:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="search"
                  placeholder="Search orders, customers..."
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-transparent rounded-xl text-sm focus:bg-white focus:border-brand-300 focus:ring-2 focus:ring-brand-100 outline-none transition-all"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button className="relative p-2.5 text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-500 rounded-full ring-2 ring-white" />
              </button>
              <Link
                to="/"
                className="hidden sm:inline-flex text-sm font-semibold text-slate-600 hover:text-brand-500 px-3 py-2 rounded-xl hover:bg-slate-50 transition-colors"
              >
                View site →
              </Link>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  )
}
