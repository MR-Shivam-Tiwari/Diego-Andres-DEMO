'use client'

import Link from 'next/link'
import { Clock, Phone, ArrowRight } from 'lucide-react'

export default function Hours() {
  const hours = [
    { day: 'Monday', time: 'Closed' },
    { day: 'Tuesday', time: '5:00 PM - 11:00 PM' },
    { day: 'Wednesday', time: '5:00 PM - 11:00 PM' },
    { day: 'Thursday', time: '5:00 PM - 11:00 PM' },
    { day: 'Friday', time: '5:00 PM - 12:00 AM' },
    { day: 'Saturday', time: '5:00 PM - 12:00 AM' },
    { day: 'Sunday', time: '5:00 PM - 10:30 PM' }
  ]

  const specialInfo = [
    {
      title: 'Last Seating',
      description: 'Last seating is 90 minutes before closing. We recommend arriving early to fully enjoy your dining experience.'
    },
    {
      title: 'Reservations',
      description: 'We accept reservations for groups of 2 or more. Walk-ins welcome based on availability.'
    },
    {
      title: 'Group Bookings',
      description: 'Groups of 8 or more require advance booking. Contact us for customized group packages and menus.'
    },
    {
      title: 'Private Events',
      description: 'Venue available for private events and celebrations. Contact our events team to discuss your vision.'
    }
  ]

  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
            Hours & Information
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to know to plan your visit to Diego Andres
          </p>
        </div>
      </section>

      {/* Hours Grid */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 border-b border-gray-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            Hours of Operation
          </h2>
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="grid md:grid-cols-2">
              {hours.map((item, index) => (
                <div
                  key={index}
                  className={`p-6 flex justify-between items-center border-b border-gray-200 ${
                    index % 2 === 1 ? 'md:border-l' : ''
                  } ${index >= hours.length - (hours.length % 2) ? 'border-b-0' : ''}`}
                >
                  <span className="font-semibold text-gray-900">{item.day}</span>
                  <span className={`font-medium ${item.time === 'Closed' ? 'text-gray-500' : 'text-gray-900'}`}>{item.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 p-6 bg-gray-100 border border-gray-300 rounded-lg flex gap-4">
            <Clock size={24} className="text-gray-900 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Last Seating</h3>
              <p className="text-gray-700 text-sm">
                Last seating is 90 minutes before closing. We recommend arriving early to fully enjoy your dining experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Special Info */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Important Information
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {specialInfo.map((info, index) => (
              <div
                key={index}
                className="bg-gray-50 p-8 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {info.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {info.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Policies */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 border-b border-gray-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12">
            Dining Policies
          </h2>

          <div className="space-y-8">
            {[
              {
                title: 'Dress Code',
                description: 'Smart casual attire is requested. No beachwear, tank tops, or athletic wear please.'
              },
              {
                title: 'Cancellations',
                description: 'Cancellations should be made 24 hours in advance. Cancellations within 24 hours may incur a charge.'
              },
              {
                title: 'Dietary Accommodations',
                description: 'We are happy to accommodate dietary restrictions and allergies. Please mention these when booking.'
              },
              {
                title: 'Private Dining',
                description: 'Space available for private events, celebrations, and corporate functions. Contact us for details.'
              }
            ].map((policy, index) => (
              <div
                key={index}
                className="pb-8 border-b border-gray-300 last:border-0"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-2">{policy.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{policy.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center text-white space-y-8">
          <h2 className="text-4xl font-bold">
            Ready to Dine with Us?
          </h2>
          <p className="text-lg text-gray-300">
            Make a reservation or call us to book your table
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              href="/booking"
              className="px-8 py-4 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 inline-flex items-center justify-center gap-2 group"
            >
              Make a Reservation
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="tel:+14158923456"
              className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-all duration-300 inline-flex items-center justify-center gap-2"
            >
              <Phone size={20} />
              Call Us
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
