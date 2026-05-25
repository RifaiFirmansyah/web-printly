import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Truck, Store, MapPin, Clock, Phone, Navigation } from 'lucide-react'
export function Delivery() {
  const navigate = useNavigate()
  const [method, setMethod] = useState<'delivery' | 'pickup'>('delivery')
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          How would you like to receive it?
        </h1>
        <p className="text-slate-600">
          Choose delivery or pick it up yourself.
        </p>
      </div>

      {/* Method Toggle */}
      <div className="flex p-1.5 bg-slate-100 rounded-2xl mb-8">
        <button
          onClick={() => setMethod('delivery')}
          className={`flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-bold rounded-xl transition-all ${method === 'delivery' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <Truck className="w-5 h-5" />
          Delivery
        </button>
        <button
          onClick={() => setMethod('pickup')}
          className={`flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-bold rounded-xl transition-all ${method === 'pickup' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <Store className="w-5 h-5" />
          Store Pickup
        </button>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-card">
        {method === 'delivery' ? (
          <div className="space-y-6">
            <div className="flex items-start gap-4 p-4 bg-brand-50 rounded-2xl border border-brand-100 mb-6">
              <Clock className="w-6 h-6 text-brand-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-brand-900">
                  Estimated Delivery: Today, 3:00 PM
                </h4>
                <p className="text-sm text-brand-700 mt-1">
                  Delivery fee of $2.50 applies to orders under $10.
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none transition-all"
                />
              </div>
              <div className="sm:col-span-2 space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                  Street Address
                </label>
                <input
                  type="text"
                  placeholder="123 Campus Drive, Building A"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                  City
                </label>
                <input
                  type="text"
                  placeholder="College Town"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                  Postal Code
                </label>
                <input
                  type="text"
                  placeholder="12345"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none transition-all"
                />
              </div>
              <div className="sm:col-span-2 space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                  Delivery Notes (Optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Leave at the front desk..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none transition-all resize-none"
                ></textarea>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="aspect-video w-full bg-slate-100 rounded-2xl overflow-hidden relative border border-slate-200">
              {/* Mock Map */}
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="absolute -inset-4 bg-brand-400/20 rounded-full animate-ping"></div>
                  <MapPin className="w-10 h-10 text-brand-500 relative z-10 drop-shadow-md" />
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 items-start justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">
                  Printly Main Store
                </h3>
                <p className="text-slate-600 mb-4">
                  456 University Ave, Suite 100
                  <br />
                  College Town, ST 12345
                </p>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span>Open today: 8:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Phone className="w-4 h-4 text-slate-400" />
                    <span>(555) 123-4567</span>
                  </div>
                </div>
              </div>

              <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-full text-sm font-bold text-slate-700 shadow-sm hover:bg-slate-50 transition-colors w-full sm:w-auto justify-center">
                <Navigation className="w-4 h-4" />
                Get Directions
              </button>
            </div>
          </div>
        )}

        <div className="mt-8 pt-8 border-t border-slate-100">
          <button
            onClick={() => navigate('/dashboard')}
            className="w-full py-4 rounded-full bg-brand-400 text-white font-bold text-lg shadow-soft hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            Confirm {method === 'delivery' ? 'Delivery Details' : 'Pickup'}
          </button>
        </div>
      </div>
    </div>
  )
}
