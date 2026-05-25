import React from 'react'
import { Link } from 'react-router-dom'
import {
  FileText,
  Clock,
  CheckCircle2,
  RotateCcw,
  ChevronRight,
} from 'lucide-react'
const mockOrders = [
  {
    id: 'PR-8492',
    file: 'Project_Proposal_Final.pdf',
    date: 'Today, 10:30 AM',
    status: 'processing',
    total: '$14.50',
  },
  {
    id: 'PR-8491',
    file: 'Marketing_Assets.zip',
    date: 'Yesterday',
    status: 'completed',
    total: '$8.00',
  },
  {
    id: 'PR-8480',
    file: 'Study_Guide_Midterm.docx',
    date: 'Oct 12, 2023',
    status: 'completed',
    total: '$3.20',
  },
  {
    id: 'PR-8475',
    file: 'Event_Flyers.pdf',
    date: 'Oct 10, 2023',
    status: 'delivered',
    total: '$45.00',
  },
]
const StatusBadge = ({ status }: { status: string }) => {
  const styles = {
    processing: 'bg-amber-50 text-amber-600 border-amber-200',
    completed: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    delivered: 'bg-brand-50 text-brand-600 border-brand-200',
  }
  const labels = {
    processing: 'In Progress',
    completed: 'Ready for Pickup',
    delivered: 'Delivered',
  }
  const currentStyle =
    styles[status as keyof typeof styles] ||
    'bg-slate-50 text-slate-600 border-slate-200'
  const currentLabel = labels[status as keyof typeof labels] || status
  return (
    <span
      className={`px-3 py-1 text-xs font-bold rounded-full border ${currentStyle}`}
    >
      {currentLabel}
    </span>
  )
}
export function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-full bg-gradient-brand p-1">
            <div className="w-full h-full rounded-full bg-white border-2 border-white overflow-hidden">
              <img
                src="https://api.dicebear.com/7.x/notionists/svg?seed=Alex&backgroundColor=transparent"
                alt="User"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Welcome back, Alex! 👋
            </h1>
            <p className="text-slate-500">
              Here's what's happening with your prints.
            </p>
          </div>
        </div>
        <Link
          to="/order"
          className="px-6 py-3 bg-brand-400 text-white font-bold rounded-full shadow-soft hover:shadow-lg hover:-translate-y-0.5 transition-all text-center"
        >
          New Print Order
        </Link>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-3 gap-6 mb-10">
        {[
          {
            label: 'Total Orders',
            value: '24',
            icon: FileText,
            color: 'text-blue-500',
            bg: 'bg-blue-50',
          },
          {
            label: 'In Progress',
            value: '1',
            icon: Clock,
            color: 'text-amber-500',
            bg: 'bg-amber-50',
          },
          {
            label: 'Completed',
            value: '23',
            icon: CheckCircle2,
            color: 'text-emerald-500',
            bg: 'bg-emerald-50',
          },
        ].map((stat, i) => (
          <div
            key={i}
            className="bg-white rounded-3xl p-6 border border-slate-100 shadow-card flex items-center gap-4"
          >
            <div
              className={`w-12 h-12 rounded-2xl ${stat.bg} flex items-center justify-center`}
            >
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-3xl font-extrabold text-slate-900">
                {stat.value}
              </p>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Orders List */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-card overflow-hidden">
        <div className="p-6 sm:px-8 border-b border-slate-100 flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-900">Recent Orders</h2>
          <button className="text-sm font-bold text-brand-500 hover:text-brand-600">
            View All
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 text-slate-500 text-sm border-b border-slate-100">
                <th className="px-6 sm:px-8 py-4 font-semibold">Order ID</th>
                <th className="px-6 sm:px-8 py-4 font-semibold">File Name</th>
                <th className="px-6 sm:px-8 py-4 font-semibold">Date</th>
                <th className="px-6 sm:px-8 py-4 font-semibold">Status</th>
                <th className="px-6 sm:px-8 py-4 font-semibold text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mockOrders.map((order) => (
                <tr
                  key={order.id}
                  className="hover:bg-slate-50/50 transition-colors group"
                >
                  <td className="px-6 sm:px-8 py-5">
                    <span className="font-bold text-slate-900">{order.id}</span>
                  </td>
                  <td className="px-6 sm:px-8 py-5">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-slate-400" />
                      <span className="font-medium text-slate-700 truncate max-w-[200px]">
                        {order.file}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 sm:px-8 py-5 text-slate-500 text-sm">
                    {order.date}
                  </td>
                  <td className="px-6 sm:px-8 py-5">
                    <StatusBadge status={order.status} />
                  </td>
                  <td className="px-6 sm:px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        className="p-2 text-slate-400 hover:text-brand-500 hover:bg-brand-50 rounded-full transition-colors"
                        title="Reorder"
                      >
                        <RotateCcw className="w-5 h-5" />
                      </button>
                      <Link
                        to="/tracking"
                        className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors"
                        title="View Details"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
