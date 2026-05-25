import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Filter, Download, ChevronRight, FileText } from 'lucide-react'
import { AdminLayout } from '../components/AdminLayout'
import { adminOrders, statusConfig } from '../data/adminOrders'
import type { OrderStatus } from '../data/adminOrders'

const statusFilters: Array<{
  key: 'all' | OrderStatus
  label: string
}> = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'processing', label: 'Processing' },
  { key: 'printing', label: 'Printing' },
  { key: 'completed', label: 'Completed' },
  { key: 'delivered', label: 'Delivered' },
  { key: 'cancelled', label: 'Cancelled' },
]

export function AdminOrders() {
  const [filter, setFilter] = useState<'all' | OrderStatus>('all')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    return adminOrders.filter((o) => {
      const matchStatus = filter === 'all' || o.status === filter
      const q = query.toLowerCase().trim()
      const matchQuery =
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.customer.name.toLowerCase().includes(q) ||
        o.customer.email.toLowerCase().includes(q) ||
        o.files.some((f) => f.name.toLowerCase().includes(q))
      return matchStatus && matchQuery
    })
  }, [filter, query])

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: adminOrders.length }
    adminOrders.forEach((o) => {
      map[o.status] = (map[o.status] || 0) + 1
    })
    return map
  }, [])

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Orders</h1>
            <p className="text-slate-500 mt-1">Manage and update all incoming print orders.</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors">
              <Download className="w-4 h-4" />
              Export
            </button>
            <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-brand-400 hover:bg-brand-500 text-white rounded-xl text-sm font-bold shadow-soft transition-all">
              <Filter className="w-4 h-4" />
              Filters
            </button>
          </div>
        </div>

        {/* Toolbar */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-4 space-y-4">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by order ID, customer name, email, or file..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-transparent rounded-xl text-sm focus:bg-white focus:border-brand-300 focus:ring-2 focus:ring-brand-100 outline-none transition-all"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto -mx-1 px-1 pb-1">
            {statusFilters.map((f) => {
              const active = filter === f.key
              const count = counts[f.key] || 0
              return (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm font-semibold border transition-all ${active ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'}`}
                >
                  {f.label}
                  <span className={`text-xs font-bold px-1.5 py-0.5 rounded-md ${active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/60 text-xs text-slate-500 uppercase tracking-wider border-b border-slate-100">
                  <th className="px-6 py-3.5 font-bold">Order</th>
                  <th className="px-6 py-3.5 font-bold">Customer</th>
                  <th className="px-6 py-3.5 font-bold">Files</th>
                  <th className="px-6 py-3.5 font-bold">Date</th>
                  <th className="px-6 py-3.5 font-bold">Status</th>
                  <th className="px-6 py-3.5 font-bold text-right">Total</th>
                  <th className="px-6 py-3.5 font-bold w-12"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                <AnimatePresence mode="popLayout">
                  {filtered.map((order) => {
                    const cfg = statusConfig[order.status]
                    return (
                      <motion.tr
                        key={order.id}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="group hover:bg-slate-50/60 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <Link to={`/admin/orders/${order.id}`} className="font-mono font-bold text-slate-900 text-sm hover:text-brand-500">
                            {order.id}
                          </Link>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-slate-100 overflow-hidden shrink-0">
                              <img src={order.customer.avatar} alt={order.customer.name} />
                            </div>
                            <div className="min-w-0">
                              <p className="font-semibold text-slate-900 text-sm truncate">{order.customer.name}</p>
                              <p className="text-xs text-slate-500 truncate">{order.customer.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2 text-sm text-slate-600">
                            <FileText className="w-4 h-4 text-slate-400 shrink-0" />
                            <span className="truncate max-w-[180px]">{order.files[0].name}</span>
                            {order.files.length > 1 && (
                              <span className="text-xs font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                                +{order.files.length - 1}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-500 whitespace-nowrap">{order.createdAt}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold rounded-full border ${cfg.classes}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                            {cfg.label}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right font-bold text-slate-900 text-sm">${order.total.toFixed(2)}</td>
                        <td className="px-6 py-4 text-right">
                          <Link to={`/admin/orders/${order.id}`} className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors">
                            <ChevronRight className="w-4 h-4" />
                          </Link>
                        </td>
                      </motion.tr>
                    )
                  })}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mx-auto mb-3">
                <Search className="w-6 h-6 text-slate-300" />
              </div>
              <p className="font-bold text-slate-900">No orders found</p>
              <p className="text-sm text-slate-500 mt-1">Try adjusting your filters or search query.</p>
            </div>
          )}

          {filtered.length > 0 && (
            <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 text-sm">
              <p className="text-slate-500">
                Showing <span className="font-bold text-slate-900">{filtered.length}</span> of <span className="font-bold text-slate-900">{adminOrders.length}</span> orders
              </p>
              <div className="flex items-center gap-1">
                <button className="px-3 py-1.5 rounded-lg text-slate-400 hover:bg-slate-50 disabled:opacity-50" disabled>Prev</button>
                <button className="px-3 py-1.5 rounded-lg bg-slate-900 text-white font-bold">1</button>
                <button className="px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-50">2</button>
                <button className="px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-50">Next</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}
