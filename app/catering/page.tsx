'use client'

import Link from 'next/link'
import { Truck, Users, Clock, Leaf, Check, ArrowRight } from 'lucide-react'

export default function Catering() {
  const packages = [
    {
      name: 'Executive Lunch Service',
      servings: 'Any quantity',
      description: 'Perfect for business meals and corporate events. Gourmet selections prepared for professional presentation.',
      includes: ['Choice of protein', 'Artisanal sides', 'Premium beverages', 'Dessert selection', 'Professional service']
    },
    {
      name: 'Buffet Service',
      servings: 'Groups of 20+',
      description: 'Interactive dining with multiple stations and customizable selections for your guests.',
      includes: ['Multiple main courses', 'Fresh salads', 'Artisanal sides', 'Bread selection', 'Dessert station', 'Bar service']
    },
    {
      name: 'Cocktail Reception',
      servings: 'Groups of 30+',
      description: 'Elegant passed hors d\'oeuvres and stationary displays perfect for celebrations.',
      includes: ['Signature appetizers', 'Premium bar service', 'Passed hors d\'oeuvres', 'Display stations', 'Professional staff']
    },
    {
      name: 'Full Event Catering',
      servings: 'Custom',
      description: 'Complete catering solution with full setup, service staff, and customized menu design.',
      includes: ['Custom menu creation', 'Service staff included', 'Premium beverages', 'Dessert options', 'Full setup & cleanup', 'Event coordination']
    }
  ]

  const services = [
    { icon: Truck, title: 'Delivery & Setup', description: 'Professional delivery to your venue with complete setup and service' },
    { icon: Users, title: 'Expert Staff', description: 'Experienced service team to manage your event seamlessly' },
    { icon: Clock, title: 'Flexible Timing', description: 'Custom timing and portion control tailored to your needs' },
    { icon: Leaf, title: 'Premium Quality', description: 'Same exceptional quality and fresh ingredients as our restaurant' }
  ]

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
            Catering Services
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Bring our culinary expertise and refined cuisine to your event
          </p>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Why Choose Diego Andres Catering
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300 text-center"
                >
                  <div className="inline-block p-4 bg-gray-100 rounded-lg mb-4">
                    <Icon className="text-gray-900" size={28} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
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

      {/* Catering Packages */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Catering Packages
          </h2>

          <div className="space-y-8">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className="bg-gray-50 p-8 rounded-lg border border-gray-200 hover:border-gray-300 transition-all duration-300"
              >
                <div className="mb-6 pb-6 border-b border-gray-300">
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">
                    {pkg.name}
                  </h3>
                  <p className="text-gray-600">
                    Minimum: {pkg.servings}
                  </p>
                </div>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  {pkg.description}
                </p>
                <div>
                  <h4 className="text-gray-900 font-bold mb-4">Includes:</h4>
                  <ul className="grid md:grid-cols-2 gap-3">
                    {pkg.includes.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-gray-600"
                      >
                        <Check size={18} className="text-gray-900 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Options */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Menu Selection
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'Main Courses',
                items: ['Pan-seared fish', 'Grilled beef filet', 'Herb-brined chicken', 'Pan-seared duck breast']
              },
              {
                title: 'Appetizers & Starters',
                items: ['House-cured salmon', 'Seared diver scallops', 'Burrata & tomatoes', 'Beef carpaccio']
              },
              {
                title: 'Sides & Salads',
                items: ['Truffle mashed potatoes', 'Grilled seasonal vegetables', 'Artisanal breads', 'Fresh salads']
              },
              {
                title: 'Desserts & Beverages',
                items: ['Dark chocolate torte', 'Crème brûlée', 'Premium wine selection', 'Craft cocktails']
              }
            ].map((section, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-lg border border-gray-200"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.items.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 text-gray-600"
                    >
                      <span className="w-2 h-2 bg-gray-900 rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customization */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">
            Fully Customizable
          </h2>
          <p className="text-lg text-gray-600 mb-12 leading-relaxed">
            Every catering order is tailored to your specific needs. Work with our culinary team to create a menu that reflects your vision and accommodates your guests.
          </p>
          <ul className="space-y-4 text-gray-700 mb-12 text-lg">
            <li className="flex items-center justify-center gap-3"><Check size={20} className="text-gray-900" /> Custom menu design for your event</li>
            <li className="flex items-center justify-center gap-3"><Check size={20} className="text-gray-900" /> Dietary accommodations and preferences</li>
            <li className="flex items-center justify-center gap-3"><Check size={20} className="text-gray-900" /> Flexible service and timing options</li>
            <li className="flex items-center justify-center gap-3"><Check size={20} className="text-gray-900" /> Professional plating and presentation</li>
            <li className="flex items-center justify-center gap-3"><Check size={20} className="text-gray-900" /> Full coordination with your event</li>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center text-white space-y-8">
          <h2 className="text-4xl font-bold">
            Ready to Elevate Your Event
          </h2>
          <p className="text-lg text-gray-300">
            Contact our catering team to discuss your event and receive a customized proposal
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 group"
          >
            Request Catering
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </main>
  )
}
