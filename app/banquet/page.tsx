'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Users, Utensils, Wine, Sparkles, ArrowRight, Check } from 'lucide-react'

export default function Banquet() {
  const spaces = [
    {
      name: 'Main Dining Room',
      capacity: '80-120 Guests',
      description: 'Elegant private dining space with sophisticated ambiance, ideal for corporate events and celebrations.',
      amenities: ['Private entrance', 'Full bar service', 'Premium sound system', 'Climate controlled', 'Flexible layouts'],
      image: 'https://plus.unsplash.com/premium_photo-1724707432306-d0c30519e2db?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TWFpbiUyMERpbmluZyUyMFJvb218ZW58MHx8MHx8fDA%3D'
    },
    {
      name: 'Garden Room',
      capacity: '40-80 Guests',
      description: 'Intimate space perfect for smaller celebrations, intimate dinners, and special occasions.',
      amenities: ['Semi-private setting', 'Ambient lighting', 'Bar service', 'Custom décor', 'Dedicated staff'],
      image: 'https://images.unsplash.com/photo-1689075181952-1b0572db30bd?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fEdhcmRlbiUyMFJvb218ZW58MHx8MHx8fDA%3D'
    },
    {
      name: 'Private Salon',
      capacity: '20-50 Guests',
      description: 'Fully private, exclusive space ideal for confidential business dinners and intimate gatherings.',
      amenities: ['Complete privacy', 'Premium finishes', 'Dedicated staff', 'Custom menus', 'Flexible seating'],
      image: 'https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    }
  ]

  const services = [
    { icon: Utensils, title: 'Chef&apos;s Tasting Menus', description: 'Work with our chef to create a bespoke multi-course menu for your event.' },
    { icon: Wine, title: 'Wine Pairings', description: 'Curated wine selections and pairings that complement your menu perfectly.' },
    { icon: Sparkles, title: 'Event Design', description: 'Dedicated event planning and coordination from concept to execution.' },
    { icon: Users, title: 'Professional Service', description: 'Expert service staff trained to exceed expectations and seamless event flow.' },
    { icon: ArrowRight, title: 'Custom Beverages', description: 'Premium spirits, craft cocktails, and specialty drinks for your celebration.' },
    { icon: Sparkles, title: 'Full Planning', description: 'Complete event management handling every detail and special requests.' }
  ]

  const eventTypes = [
    'Corporate Dinners',
    'Wedding Receptions',
    'Milestone Celebrations',
    'Anniversary Dinners',
    'Intimate Gatherings',
    'Business Functions',
    'Special Occasions',
    'Private Events'
  ]

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
            Private Events & Banquets
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Elegant spaces and culinary expertise for your most important celebrations
          </p>
        </div>
      </section>

      {/* Venues Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Our Event Spaces
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {spaces.map((space, index) => (
              <div
                key={index}
                className="bg-white rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300 overflow-hidden"
              >
                <div className="relative h-40 w-full">
                  <Image
                    src={space.image}
                    alt={`${space.name} at Diego Andres`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {space.name}
                  </h3>
                  <p className="text-gray-700 font-semibold text-sm mb-4">
                    {space.capacity}
                  </p>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {space.description}
                  </p>
                  <ul className="space-y-2">
                    {space.amenities.map((amenity, i) => (
                      <li key={i} className="flex gap-2 items-start text-sm text-gray-600">
                        <Check size={16} className="text-gray-900 flex-shrink-0 mt-0.5" />
                        <span>{amenity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Event Services
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <div
                  key={index}
                  className="bg-gray-50 p-8 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300"
                >
                  <div className="inline-block p-3 bg-gray-200 rounded-lg mb-4">
                    <Icon size={24} className="text-gray-900" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Event Types */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Event Types We Host
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {eventTypes.map((type, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg border border-gray-200 hover:border-gray-300 text-center"
              >
                <p className="text-gray-900 font-semibold">
                  {type}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Event Packages
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Intimate Gathering',
                capacity: 'Up to 50 guests',
                features: ['Chef-curated menu', 'Bar service', 'Professional service staff', 'Event coordination']
              },
              {
                name: 'Elegant Reception',
                capacity: 'Up to 120 guests',
                features: ['Custom menu design', 'Full bar program', 'Wine pairings', 'Event planning', 'Premium service']
              },
              {
                name: 'Grand Celebration',
                capacity: 'Up to 150 guests',
                features: ['Bespoke menu creation', 'Premium beverages', 'Full event coordination', 'Dedicated staff', 'Luxury experience']
              }
            ].map((pkg, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300 overflow-hidden"
              >
                <div className={`h-2 bg-gray-900`} />
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                  <p className="text-gray-700 font-semibold text-sm mb-6">{pkg.capacity}</p>
                  <ul className="space-y-3">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex gap-2 items-start text-sm text-gray-600">
                        <Check size={16} className="text-gray-900 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center text-white space-y-8">
          <h2 className="text-4xl font-bold">
            Plan Your Event
          </h2>
          <p className="text-lg text-gray-300">
            Contact our events team to discuss your vision and create an unforgettable celebration
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 group"
          >
            Get in Touch
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </main>
  )
}
