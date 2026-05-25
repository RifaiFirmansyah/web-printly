import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Zap,
  DollarSign,
  Truck,
  FileText,
  Upload,
  CheckCircle,
} from 'lucide-react'
export function Landing() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-40 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Decorative background blobs */}
        <div className="absolute top-0 right-0 -z-10 translate-x-1/3 -translate-y-1/4">
          <div className="w-96 h-96 bg-brand-200/40 rounded-full blur-3xl" />
        </div>
        <div className="absolute bottom-0 left-0 -z-10 -translate-x-1/3 translate-y-1/4">
          <div className="w-80 h-80 bg-[#fecfef]/40 rounded-full blur-3xl" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
            }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 text-brand-600 font-semibold text-sm mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
              </span>
              Now delivering to campus & offices
            </div>
            <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
              Print Your Documents,{' '}
              <span className="text-gradient">Effortlessly.</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Skip the line at the local print shop. Upload your files,
              customize your print options, and get them delivered right to your
              desk or dorm.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/order"
                className="inline-flex justify-center items-center px-8 py-4 rounded-full bg-brand-400 text-white font-bold text-lg shadow-soft hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                Start Printing
              </Link>
              <Link
                to="/tracking"
                className="inline-flex justify-center items-center px-8 py-4 rounded-full bg-white text-slate-700 font-bold text-lg border-2 border-slate-100 hover:border-brand-200 hover:bg-brand-50 transition-all"
              >
                Track Order
              </Link>
            </div>
          </motion.div>

          {/* Custom SVG Illustration */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.6,
              delay: 0.2,
            }}
            className="relative h-[400px] lg:h-[500px] flex items-center justify-center"
          >
            <div className="relative w-full max-w-md aspect-square">
              {/* Printer Base */}
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-64 h-32 bg-white rounded-3xl shadow-card border border-slate-100 z-20 flex flex-col justify-end p-4">
                <div className="w-full h-2 bg-slate-100 rounded-full mb-2"></div>
                <div className="flex justify-between items-center">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    <div className="w-3 h-3 rounded-full bg-brand-400"></div>
                  </div>
                  <div className="w-16 h-1 bg-slate-200 rounded-full"></div>
                </div>
              </div>

              {/* Paper coming out */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute bottom-32 left-1/2 -translate-x-1/2 w-48 h-56 bg-white rounded-xl shadow-lg border border-slate-100 z-10 p-4 flex flex-col gap-3"
              >
                <div className="w-3/4 h-3 bg-brand-100 rounded-full"></div>
                <div className="w-full h-3 bg-slate-100 rounded-full"></div>
                <div className="w-5/6 h-3 bg-slate-100 rounded-full"></div>
                <div className="w-full h-3 bg-slate-100 rounded-full mt-4"></div>
                <div className="w-4/5 h-3 bg-slate-100 rounded-full"></div>

                {/* Floating elements around */}
                <motion.div
                  className="absolute -right-12 top-10 bg-white p-3 rounded-2xl shadow-card"
                  animate={{
                    y: [0, 15, 0],
                    rotate: [0, 5, 0],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <FileText className="w-6 h-6 text-brand-400" />
                </motion.div>
                <motion.div
                  className="absolute -left-10 bottom-10 bg-white p-3 rounded-2xl shadow-card"
                  animate={{
                    y: [0, -15, 0],
                    rotate: [0, -5, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 1,
                  }}
                >
                  <CheckCircle className="w-6 h-6 text-green-400" />
                </motion.div>
              </motion.div>

              {/* Back paper tray */}
              <div className="absolute bottom-24 left-1/2 -translate-x-1/2 w-56 h-40 bg-slate-100 rounded-2xl z-0 -rotate-6 transform origin-bottom"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Why choose Printly?
            </h2>
            <p className="text-slate-600">
              We make printing as easy as ordering food. No more USB drives, no
              more waiting in line.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: 'Fast Turnaround',
                desc: 'Most orders are ready within 2 hours. Need it faster? Choose express printing.',
                color: 'text-amber-500',
                bg: 'bg-amber-50',
              },
              {
                icon: DollarSign,
                title: 'Affordable Pricing',
                desc: 'Student-friendly prices with no hidden fees. See exactly what you pay upfront.',
                color: 'text-emerald-500',
                bg: 'bg-emerald-50',
              },
              {
                icon: Truck,
                title: 'Delivery Available',
                desc: 'Get your documents delivered straight to your dorm, office, or home.',
                color: 'text-brand-500',
                bg: 'bg-brand-50',
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{
                  y: -5,
                }}
                className="p-8 rounded-3xl bg-slate-50 border border-slate-100 transition-all hover:shadow-card"
              >
                <div
                  className={`w-14 h-14 rounded-2xl ${feature.bg} flex items-center justify-center mb-6`}
                >
                  <feature.icon className={`w-7 h-7 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-brand-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-16">
            How it works
          </h2>

          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-0.5 bg-brand-200 -translate-y-1/2 z-0 border-dashed border-t-2 border-brand-200"></div>

            {[
              {
                icon: Upload,
                title: '1. Upload Files',
                desc: 'Drag and drop your PDFs or Word documents.',
              },
              {
                icon: FileText,
                title: '2. Choose Options',
                desc: 'Select paper size, color, and finishing options.',
              },
              {
                icon: Truck,
                title: '3. Receive Prints',
                desc: 'Pick up in-store or get them delivered to you.',
              },
            ].map((step, i) => (
              <div
                key={i}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <div className="w-20 h-20 rounded-full bg-white shadow-card border-4 border-brand-100 flex items-center justify-center mb-6 text-brand-500">
                  <step.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
