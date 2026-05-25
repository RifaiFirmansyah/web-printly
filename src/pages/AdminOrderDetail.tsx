import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  FileText,
  Download,
  Eye,
  MapPin,
  Truck,
  Store,
  Mail,
  Phone,
  Calendar,
  Check,
  Printer as PrinterIcon,
} from 'lucide-react'
import { AdminLayout } from '../components/AdminLayout'
import { adminOrders, statusConfig } from '../data/adminOrders'
import type { OrderStatus } from '../data/adminOrders'
const statusFlow: OrderStatus[] = [
  'pending',
  'processing',
  'printing',
  'completed',
  'delivered',
]
export function AdminOrderDetail() {
  const { orderId } = useParams<{
    orderId: string
  }>()
  const initial = adminOrders.find((o) => o.id === orderId) || adminOrders[0]
  const [status, setStatus] = useState<OrderStatus>(initial.status)
  const [savedToast, setSavedToast] = useState(false)
  const order = initial
  const cfg = statusConfig[status]
  const currentIndex = statusFlow.indexOf(status)
  const handleStatusChange = (newStatus: OrderStatus) => {
    setStatus(newStatus)
    setSavedToast(true)
    setTimeout(() => setSavedToast(false), 2000)
  }
  return (
    <AdminLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <Link
              to="/admin/orders"
              className="mt-1 p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 font-mono">
                  {order.id}
                </h1>
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold rounded-full border ${cfg.classes}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                  {cfg.label}
                </span>
              </div>
              <p className="text-slate-500 mt-1 text-sm flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                Placed {order.createdAt}
              </p>
            </div>
          </div>
        </div>

        {/* Save toast */}
        <motion.div
          initial={false}
          animate={{
            opacity: savedToast ? 1 : 0,
            y: savedToast ? 0 : -10,
          }}
          className="fixed top-20 right-6 z-50 pointer-events-none"
        >
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 text-sm font-bold">
            <Check className="w-4 h-4" />
            Status updated
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Status updater */}
            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-card">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="font-bold text-slate-900">Order progress</h2>
                  <p className="text-sm text-slate-500 mt-0.5">
                    Update the status as the order moves through the shop.
                  </p>
                </div>
              </div>

              {/* Stepper */}
              <div className="relative mb-6">
                <div className="absolute top-4 left-4 right-4 h-0.5 bg-slate-100" />
                <motion.div
                  className="absolute top-4 left-4 h-0.5 bg-brand-400"
                  initial={false}
                  animate={{
                    width:
                      currentIndex < 0
                        ? '0%'
                        : `calc(${(currentIndex / (statusFlow.length - 1)) * 100}% - ${currentIndex === 0 ? '0px' : '0px'})`,
                  }}
                  transition={{
                    duration: 0.4,
                  }}
                />
                <div className="relative grid grid-cols-5 gap-2">
                  {statusFlow.map((s, i) => {
                    const done = i < currentIndex
                    const active = i === currentIndex
                    const c = statusConfig[s]
                    return (
                      <div
                        key={s}
                        className="flex flex-col items-center text-center"
                      >
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${done ? 'bg-brand-400 border-brand-400 text-white' : active ? 'bg-white border-brand-400 text-brand-500' : 'bg-white border-slate-200 text-slate-300'}`}
                        >
                          {done ? (
                            <Check className="w-4 h-4" />
                          ) : (
                            <span className="text-xs font-bold">{i + 1}</span>
                          )}
                          {active && (
                            <span className="absolute mt-8 w-2 h-2 rounded-full bg-brand-500 animate-pulse-soft" />
                          )}
                        </div>
                        <p
                          className={`text-[11px] sm:text-xs font-bold mt-2 ${done || active ? 'text-slate-900' : 'text-slate-400'}`}
                        >
                          {c.label}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Status buttons */}
              <div className="border-t border-slate-100 pt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Set status
                </p>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(statusConfig) as OrderStatus[]).map((s) => {
                    const c = statusConfig[s]
                    const isCurrent = s === status
                    return (
                      <button
                        key={s}
                        onClick={() => handleStatusChange(s)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${isCurrent ? `${c.classes} ring-2 ring-offset-1 ring-slate-900/10` : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
                        {c.label}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Files */}
            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-card">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="font-bold text-slate-900">Uploaded files</h2>
                  <p className="text-sm text-slate-500 mt-0.5">
                    {order.files.length}{' '}
                    {order.files.length === 1 ? 'file' : 'files'} ·{' '}
                    {order.files.reduce((acc, f) => acc + f.pages, 0)} total
                    pages
                  </p>
                </div>
                <button className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 rounded-lg text-xs font-bold text-slate-700 transition-colors">
                  <Download className="w-3.5 h-3.5" />
                  Download all
                </button>
              </div>

              <div className="space-y-2">
                {order.files.map((file) => (
                  <div
                    key={file.id}
                    className="flex items-center justify-between p-3 bg-slate-50/60 hover:bg-slate-50 rounded-xl transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-brand-100 flex items-center justify-center shrink-0">
                        <FileText className="w-5 h-5 text-brand-500" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-900 text-sm truncate">
                          {file.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          {file.type} · {file.size} · {file.pages} pages
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0 ml-2">
                      <button
                        className="p-2 text-slate-400 hover:text-slate-900 hover:bg-white rounded-lg transition-colors"
                        title="Preview"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        className="p-2 text-slate-400 hover:text-slate-900 hover:bg-white rounded-lg transition-colors"
                        title="Download"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Print options */}
            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-card">
              <h2 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <PrinterIcon className="w-4 h-4 text-slate-400" />
                Print specifications
              </h2>
              <dl className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4">
                {[
                  {
                    label: 'Print type',
                    value: order.options.printType,
                  },
                  {
                    label: 'Paper size',
                    value: order.options.paperSize,
                  },
                  {
                    label: 'Copies',
                    value: order.options.copies.toString(),
                  },
                  {
                    label: 'Layout',
                    value: order.options.doubleSided
                      ? 'Double-sided'
                      : 'Single-sided',
                  },
                  {
                    label: 'Finishing',
                    value: order.options.finishing.length
                      ? order.options.finishing.join(', ')
                      : 'None',
                  },
                ].map((item) => (
                  <div key={item.label}>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                      {item.label}
                    </dt>
                    <dd className="text-sm font-semibold text-slate-900">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Customer */}
            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-card">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                Customer
              </p>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-full bg-gradient-brand p-0.5">
                  <div className="w-full h-full rounded-full bg-white overflow-hidden">
                    <img
                      src={order.customer.avatar}
                      alt={order.customer.name}
                    />
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-slate-900 truncate">
                    {order.customer.name}
                  </p>
                  <p className="text-xs text-slate-500 truncate">Customer</p>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <a
                  href={`mailto:${order.customer.email}`}
                  className="flex items-center gap-2 text-slate-600 hover:text-brand-500 transition-colors"
                >
                  <Mail className="w-4 h-4 text-slate-400" />
                  <span className="truncate">{order.customer.email}</span>
                </a>
                <div className="flex items-center gap-2 text-slate-600">
                  <Phone className="w-4 h-4 text-slate-400" />
                  <span>(555) 123-4567</span>
                </div>
              </div>

              <button className="w-full mt-5 py-2.5 bg-slate-50 hover:bg-slate-100 rounded-xl text-sm font-bold text-slate-700 transition-colors">
                View customer profile
              </button>
            </div>

            {/* Delivery */}
            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-card">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                {order.delivery.method}
              </p>
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center shrink-0">
                  {order.delivery.method === 'Delivery' ? (
                    <Truck className="w-5 h-5 text-brand-500" />
                  ) : (
                    <Store className="w-5 h-5 text-brand-500" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  {order.delivery.address ? (
                    <>
                      <p className="text-sm font-semibold text-slate-900">
                        {order.delivery.address}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        ETA: {order.delivery.estimatedTime}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-sm font-semibold text-slate-900">
                        In-store pickup
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Ready: {order.delivery.estimatedTime}
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Total */}
            <div className="bg-gradient-to-br from-brand-50 to-white rounded-2xl p-6 border border-brand-100">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-500 mb-2">
                Order total
              </p>
              <p className="text-4xl font-extrabold text-slate-900 mb-4">
                ${order.total.toFixed(2)}
              </p>
              <div className="space-y-1.5 text-sm text-slate-600 pt-4 border-t border-brand-100">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-900">
                    ${(order.total * 0.92).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span className="font-semibold text-slate-900">
                    ${(order.total * 0.08).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
