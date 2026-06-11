'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Calendar, Users, Clock, Mail, Phone, ArrowRight, Check } from 'lucide-react'

export default function Booking() {
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    occasion: '',
    specialRequests: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setBookingData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setBookingData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      guests: '2',
      occasion: '',
      specialRequests: ''
    })
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
            Reserve Your Table
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Secure your spot at Diego Andres in just a few steps
          </p>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Why Book */}
            <div className="md:col-span-1">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Book Online
              </h2>

              <div className="space-y-6">
                {[
                  { icon: Clock, title: 'Quick Booking', desc: 'Reserve in just a few minutes' },
                  { icon: Check, title: 'Instant Confirmation', desc: 'Receive confirmation immediately' },
                  { icon: Calendar, title: 'View Availability', desc: 'See real-time available times' },
                  { icon: Users, title: 'Flexible Groups', desc: 'Perfect for any party size' }
                ].map((feature, index) => {
                  const Icon = feature.icon
                  return (
                    <div key={index}>
                      <div className="flex gap-3 mb-2">
                        <Icon className="text-gray-900 flex-shrink-0" size={24} />
                        <h3 className="font-bold text-gray-900 text-sm">
                          {feature.title}
                        </h3>
                      </div>
                      <p className="text-gray-600 text-xs ml-9">
                        {feature.desc}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Form */}
            <div className="md:col-span-2">
              <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg border border-gray-200 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-8">
                  Guest Information
                </h3>

                <div className="space-y-6">
                  {/* Name, Email, Phone */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={bookingData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 text-sm"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={bookingData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 text-sm"
                        required
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={bookingData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 text-sm"
                      required
                    />
                  </div>

                  {/* Date, Time, Guests */}
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Date
                      </label>
                      <input
                        type="date"
                        name="date"
                        value={bookingData.date}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 text-sm"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Time
                      </label>
                      <input
                        type="time"
                        name="time"
                        value={bookingData.time}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 text-sm"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Guests
                      </label>
                      <select
                        name="guests"
                        value={bookingData.guests}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 text-sm"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 16, 18, 20].map(num => (
                          <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Occasion */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Occasion (Optional)
                    </label>
                    <select
                      name="occasion"
                      value={bookingData.occasion}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 text-sm"
                    >
                      <option value="">Select an occasion</option>
                      <option value="anniversary">Anniversary</option>
                      <option value="birthday">Birthday</option>
                      <option value="business">Business Meal</option>
                      <option value="celebration">Celebration</option>
                      <option value="date">Date Night</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  {/* Special Requests */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Special Requests
                    </label>
                    <textarea
                      name="specialRequests"
                      value={bookingData.specialRequests}
                      onChange={handleChange}
                      rows={3}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 text-sm resize-none"
                      placeholder="Dietary restrictions, seating preferences, etc."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    Complete Reservation
                    <ArrowRight size={20} />
                  </button>
                </div>

                {submitted && (
                  <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-center font-medium">
                    Reservation confirmed! We&apos;ll send a confirmation to your email.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Reservation Information
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Calendar,
                title: 'Flexible Timing',
                desc: 'We offer various seating times. Last seating is 90 minutes before closing.'
              },
              {
                icon: Phone,
                title: 'Need Help?',
                desc: 'Call us at +1 (415) 892-3456 for special requests or large group bookings.'
              },
              {
                icon: Users,
                title: 'Group Bookings',
                desc: 'Groups of 8+ should contact us directly for personalized arrangements.'
              }
            ].map((info, index) => {
              const Icon = info.icon
              return (
                <div key={index} className="bg-gray-50 p-8 rounded-lg border border-gray-200 text-center">
                  <Icon size={32} className="mx-auto mb-4 text-gray-900" />
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{info.title}</h3>
                  <p className="text-gray-600 text-sm">{info.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}
