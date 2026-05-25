import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Package,
  CheckCircle2,
  Clock,
  DollarSign,
  TrendingUp,
  ArrowUpRight,
  FileText,
} from 'lucide-react'
import { AdminLayout } from '../components/AdminLayout'
import { adminOrders, statusConfig } from '../data/adminOrders'
const stats = [
  {
    label: 'Total Orders',
    value: '147',
    delta: '+12.5%',
    icon: Package,
    color: 'text-brand-500',
    bg: 'bg-brand-50',
  },
  {
    label: 'Completed',
    value: '128',
    delta: '+8.2%',
    icon: CheckCircle2,
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
  },
  {
    label: 'In Progress',
    value: '14',
    delta: '+3',
    icon: Clock,
    color: 'text-amber-500',
    bg: 'bg-amber-50',
  },
  {
    label: 'Revenue (mo.)',
    value: '$3,840',
    delta: '+18.4%',
    icon: DollarSign,
    color: 'text-blue-500',
    bg: 'bg-blue-50',
  },
]
// Mock weekly volume data
const weeklyData = [
  {
    day: 'Mon',
    value: 12,
  },
  {
    day: 'Tue',
    value: 18,
  },
  {
    day: 'Wed',
    value: 15,
  },
  {
    day: 'Thu',
    value: 24,
  },
  {
    day: 'Fri',
    value: 28,
  },
  {
    day: 'Sat',
    value: 22,
  },
  {
    day: 'Sun',
    value: 16,
  },
]
const maxValue = Math.max(...weeklyData.map((d) => d.value))
export function AdminDashboard() {
  const recentOrders = adminOrders.slice(0, 5)
  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Dashboard
            </h1>
            <p className="text-slate-500 mt-1">
              Welcome back, Riley. Here's what's happening at your shop today.
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-slate-100 text-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-slate-600">Shop status:</span>
            <span className="font-bold text-slate-900">Open</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{
                opacity: 0,
                y: 10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: i * 0.05,
              }}
              className="bg-white rounded-2xl p-5 border border-slate-100 shadow-card"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}
                >
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <span className="inline-flex items-center gap-0.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  <TrendingUp className="w-3 h-3" />
                  {stat.delta}
                </span>
              </div>
              <p className="text-2xl font-extrabold text-slate-900">
                {stat.value}
              </p>
              <p className="text-sm text-slate-500 mt-0.5">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Chart */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-100 shadow-card">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="font-bold text-slate-900">Orders this week</h2>
                <p className="text-sm text-slate-500 mt-0.5">
                  Daily order volume
                </p>
              </div>
              <select className="text-sm font-medium text-slate-600 bg-slate-50 border border-slate-100 rounded-lg px-3 py-1.5 outline-none focus:ring-2 focus:ring-brand-100">
                <option>This week</option>
                <option>Last week</option>
                <option>This month</option>
              </select>
            </div>

            <div className="flex items-end justify-between gap-3 h-48 px-2">
              {weeklyData.map((d, i) => (
                <div
                  key={d.day}
                  className="flex-1 flex flex-col items-center gap-2"
                >
                  <div className="w-full flex-1 flex items-end">
                    <motion.div
                      initial={{
                        height: 0,
                      }}
                      animate={{
                        height: `${(d.value / maxValue) * 100}%`,
                      }}
                      transition={{
                        delay: i * 0.05,
                        duration: 0.5,
                        ease: 'easeOut',
                      }}
                      className="w-full bg-gradient-to-t from-brand-400 to-brand-200 rounded-t-lg relative group cursor-pointer"
                    >
                      <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-xs font-bold text-slate-700 bg-white px-2 py-0.5 rounded-md shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                        {d.value}
                      </span>
                    </motion.div>
                  </div>
                  <span className="text-xs font-medium text-slate-500">
                    {d.day}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Status Breakdown */}
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-card">
            <h2 className="font-bold text-slate-900 mb-1">Status overview</h2>
            <p className="text-sm text-slate-500 mb-6">
              Current order pipeline
            </p>

            <div className="space-y-4">
              {[
                {
                  status: 'pending',
                  count: 4,
                  percent: 15,
                },
                {
                  status: 'processing',
                  count: 6,
                  percent: 25,
                },
                {
                  status: 'printing',
                  count: 8,
                  percent: 32,
                },
                {
                  status: 'completed',
                  count: 5,
                  percent: 18,
                },
                {
                  status: 'delivered',
                  count: 3,
                  percent: 10,
                },
              ].map((item) => {
                const cfg =
                  statusConfig[item.status as keyof typeof statusConfig]
                return (
                  <div key={item.status}>
                    <div className="flex justify-between items-center mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                        <span className="text-sm font-medium text-slate-700">
                          {cfg.label}
                        </span>
                      </div>
                      <span className="text-sm font-bold text-slate-900">
                        {item.count}
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{
                          width: 0,
                        }}
                        animate={{
                          width: `${item.percent}%`,
                        }}
                        transition={{
                          duration: 0.8,
                          ease: 'easeOut',
                        }}
                        className={`h-full ${cfg.dot} rounded-full`}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
          <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
            <div>
              <h2 className="font-bold text-slate-900">Recent orders</h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Latest activity across your shop
              </p>
            </div>
            <Link
              to="/admin/orders"
              className="inline-flex items-center gap-1 text-sm font-bold text-brand-500 hover:text-brand-600"
            >
              View all <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="divide-y divide-slate-50">
            {recentOrders.map((order) => {
              const cfg = statusConfig[order.status]
              return (
                <Link
                  key={order.id}
                  to={`/admin/orders/${order.id}`}
                  className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50/60 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-brand p-0.5 shrink-0">
                    <div className="w-full h-full rounded-full bg-white overflow-hidden">
                      <img
                        src={order.customer.avatar}
                        alt={order.customer.name}
                      />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-slate-900 text-sm">
                        {order.customer.name}
                      </p>
                      <span className="text-xs text-slate-400">·</span>
                      <p className="text-xs font-mono text-slate-500">
                        {order.id}
                      </p>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5">
                      <FileText className="w-3 h-3" />
                      <span className="truncate">{order.files[0].name}</span>
                      {order.files.length > 1 && (
                        <span className="text-slate-400">
                          +{order.files.length - 1}
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="hidden sm:block text-xs text-slate-500">
                    {order.createdAt}
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold rounded-full border ${cfg.classes}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                    {cfg.label}
                  </span>
                  <span className="font-bold text-slate-900 text-sm w-16 text-right">
                    ${order.total.toFixed(2)}
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
