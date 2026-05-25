import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Printer, Mail, Lock, ArrowRight } from 'lucide-react'
export function Login() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 relative overflow-hidden bg-brand-50/30">
      {/* Decorative Elements */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 10, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-20 left-20 w-32 h-32 bg-brand-200/40 rounded-full blur-2xl"
      />
      <motion.div
        animate={{
          y: [0, 20, 0],
          rotate: [0, -10, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
        className="absolute bottom-20 right-20 w-40 h-40 bg-[#fecfef]/40 rounded-full blur-2xl"
      />

      {/* Floating Shapes */}
      <motion.div
        animate={{
          y: [0, -15, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/4 right-1/4 w-12 h-12 bg-white rounded-2xl shadow-card rotate-12 flex items-center justify-center"
      >
        <div className="w-6 h-1 bg-brand-200 rounded-full"></div>
      </motion.div>
      <motion.div
        animate={{
          y: [0, 15, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
        className="absolute bottom-1/3 left-1/4 w-16 h-16 bg-white rounded-full shadow-card flex items-center justify-center"
      >
        <div className="w-8 h-8 border-4 border-brand-100 rounded-full"></div>
      </motion.div>

      <div className="w-full max-w-md relative z-10">
        <div className="bg-white rounded-[2rem] shadow-xl shadow-brand-100/50 p-8 sm:p-10 border border-white/50 backdrop-blur-xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-50 mb-6">
              <Printer className="w-8 h-8 text-brand-500" />
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 mb-2">
              Welcome back!
            </h1>
            <p className="text-slate-500">
              Sign in to manage your print orders.
            </p>
          </div>

          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="email"
                  className="block w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400 transition-all"
                  placeholder="you@university.edu"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between ml-1">
                <label className="text-sm font-bold text-slate-700">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-sm font-bold text-brand-500 hover:text-brand-600"
                >
                  Forgot?
                </Link>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="password"
                  className="block w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400 transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button className="w-full flex items-center justify-center gap-2 py-4 px-4 border border-transparent rounded-2xl text-white bg-brand-400 hover:bg-brand-500 font-bold text-lg shadow-soft hover:shadow-lg hover:-translate-y-0.5 transition-all mt-8">
              Sign In
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-slate-500 text-sm">
              Don't have an account?{' '}
              <Link to="/signup" className="font-bold text-brand-500 hover:text-brand-600">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
