import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Printer, Menu, X, User } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
export function Layout({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()
  const navLinks = [
    {
      name: 'Home',
      path: '/',
    },
    {
      name: 'Order Print',
      path: '/order',
    },
    {
      name: 'Track',
      path: '/tracking',
    },
    {
      name: 'Dashboard',
      path: '/dashboard',
    },
  ]
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-brand-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-brand-100 p-2 rounded-xl group-hover:bg-brand-200 transition-colors">
                <Printer className="w-6 h-6 text-brand-500" />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-800">
                Printly
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-brand-500 ${location.pathname === link.path ? 'text-brand-500' : 'text-slate-600'}`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-4">
              <Link
                to="/login"
                className="text-sm font-medium text-slate-600 hover:text-brand-500 transition-colors flex items-center gap-2"
              >
                <User className="w-4 h-4" />
                Sign In
              </Link>
              <Link
                to="/order"
                className="bg-brand-400 hover:bg-brand-500 text-white px-5 py-2 rounded-full text-sm font-bold shadow-soft transition-all hover:shadow-lg hover:-translate-y-0.5"
              >
                Start Printing
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-slate-600"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{
                opacity: 0,
                height: 0,
              }}
              animate={{
                opacity: 1,
                height: 'auto',
              }}
              exit={{
                opacity: 0,
                height: 0,
              }}
              className="md:hidden bg-white border-b border-brand-100 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block px-3 py-2 rounded-xl text-base font-medium ${location.pathname === link.path ? 'bg-brand-50 text-brand-500' : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="pt-4 mt-4 border-t border-slate-100 flex flex-col gap-3">
                  <Link
                    to="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-3 py-2 text-center rounded-xl text-base font-medium text-slate-600 bg-slate-50"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/order"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-3 py-2 text-center rounded-xl text-base font-bold text-white bg-brand-400"
                  >
                    Start Printing
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-white border-t border-brand-100 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Printer className="w-5 h-5 text-brand-300" />
            <span className="font-bold text-lg text-slate-400">Printly</span>
          </div>
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} Printly. Making printing effortless.
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="text-slate-400 hover:text-brand-400 transition-colors"
            >
              Terms
            </a>
            <a
              href="#"
              className="text-slate-400 hover:text-brand-400 transition-colors"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-slate-400 hover:text-brand-400 transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
