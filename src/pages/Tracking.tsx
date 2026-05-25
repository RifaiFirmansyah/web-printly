import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Upload,
  Settings,
  Printer,
  CheckCircle2,
  Package,
  MapPin,
  Clock,
  File,
} from 'lucide-react'
const steps = [
  {
    id: 'uploaded',
    label: 'Uploaded',
    icon: Upload,
  },
  {
    id: 'processing',
    label: 'Processing',
    icon: Settings,
  },
  {
    id: 'printing',
    label: 'Printing',
    icon: Printer,
  },
  {
    id: 'ready',
    label: 'Ready / Delivered',
    icon: CheckCircle2,
  },
]
export function Tracking() {
  // Mock progress state
  const [currentStep, setCurrentStep] = useState(2) // 0-3 index
  // Auto advance for demo purposes
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev < 3 ? prev + 1 : prev))
    }, 5000)
    return () => clearInterval(timer)
  }, [])
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-50 text-brand-500 mb-4">
          <Package className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          Order #PR-8492
        </h1>
        <p className="text-slate-600">Estimated completion: Today, 2:30 PM</p>
      </div>

      {/* Stepper */}
      <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-card mb-8">
        <div className="relative">
          {/* Progress Bar Background */}
          <div className="absolute top-1/2 left-0 w-full h-1.5 bg-slate-100 -translate-y-1/2 rounded-full hidden sm:block"></div>

          {/* Active Progress Bar */}
          <motion.div
            className="absolute top-1/2 left-0 h-1.5 bg-brand-400 -translate-y-1/2 rounded-full hidden sm:block"
            initial={{
              width: '0%',
            }}
            animate={{
              width: `${(currentStep / (steps.length - 1)) * 100}%`,
            }}
            transition={{
              duration: 0.5,
              ease: 'easeInOut',
            }}
          ></motion.div>

          <div className="relative flex flex-col sm:flex-row justify-between gap-8 sm:gap-0">
            {steps.map((step, index) => {
              const isCompleted = index < currentStep
              const isActive = index === currentStep
              const isPending = index > currentStep
              return (
                <div
                  key={step.id}
                  className="flex sm:flex-col items-center gap-4 sm:gap-3 relative z-10"
                >
                  <div
                    className={`
                    w-12 h-12 rounded-full flex items-center justify-center border-4 transition-colors duration-300
                    ${isCompleted ? 'bg-brand-400 border-white text-white shadow-md' : ''}
                    ${isActive ? 'bg-white border-brand-400 text-brand-500 shadow-md' : ''}
                    ${isPending ? 'bg-white border-slate-100 text-slate-300' : ''}
                  `}
                  >
                    <step.icon className="w-5 h-5" />
                    {isActive && (
                      <span className="absolute -top-1 -right-1 flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-500"></span>
                      </span>
                    )}
                  </div>
                  <div className="sm:text-center">
                    <p
                      className={`font-bold ${isActive ? 'text-brand-600' : isCompleted ? 'text-slate-900' : 'text-slate-400'}`}
                    >
                      {step.label}
                    </p>
                    {isActive && (
                      <p className="text-xs text-brand-400 font-medium mt-0.5">
                        In Progress...
                      </p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Order Details */}
      <div className="grid sm:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-card">
          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <File className="w-5 h-5 text-slate-400" />
            Order Summary
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-start pb-4 border-b border-slate-50">
              <div>
                <p className="font-medium text-slate-900">
                  Project_Proposal_Final.pdf
                </p>
                <p className="text-sm text-slate-500">
                  Color • A4 • Double-sided
                </p>
              </div>
              <span className="font-medium text-slate-900">x2</span>
            </div>
            <div className="flex justify-between items-start pb-4 border-b border-slate-50">
              <div>
                <p className="font-medium text-slate-900">
                  Lecture_Notes_Ch4.docx
                </p>
                <p className="text-sm text-slate-500">
                  B&W • Letter • Single-sided
                </p>
              </div>
              <span className="font-medium text-slate-900">x1</span>
            </div>
            <div className="pt-2 flex justify-between items-center text-lg font-bold text-slate-900">
              <span>Total Paid</span>
              <span>$14.50</span>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-brand-50 rounded-3xl p-8 border border-brand-100">
            <h3 className="text-lg font-bold text-brand-900 mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-brand-500" />
              Delivery Method
            </h3>
            <p className="font-medium text-brand-800 mb-1">Campus Delivery</p>
            <p className="text-sm text-brand-600 mb-4">
              Engineering Building, Room 402
            </p>

            <Link
              to="/delivery"
              className="inline-block px-4 py-2 bg-white rounded-full text-sm font-bold text-brand-600 shadow-sm hover:shadow-md transition-all"
            >
              Update Details
            </Link>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-card flex items-start gap-4">
            <div className="p-3 bg-amber-50 rounded-2xl text-amber-500">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-1">Need it faster?</h4>
              <p className="text-sm text-slate-600 mb-3">
                Upgrade to priority printing for $5.00 to skip the queue.
              </p>
              <button className="text-sm font-bold text-amber-600 hover:text-amber-700">
                Upgrade Order &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

