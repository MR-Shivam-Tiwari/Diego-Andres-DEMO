'use client'

import Link from 'next/link'
import { Check, ArrowRight } from 'lucide-react'

export default function MenuKit() {
  const kits = [
    {
      name: 'Intimate Dinner',
      price: '$95 per person',
      servings: 'For 2',
      description: 'Perfect for anniversaries, proposals, and romantic celebrations',
      items: [
        'Premium appetizer of choice',
        'Choice of two main courses',
        'Artisanal sides & vegetables',
        'House dessert selection',
        'Wine pairing recommendations',
        'Complimentary presentation & setup'
      ]
    },
    {
      name: 'Celebration Menu',
      price: '$85 per person',
      servings: 'For 4-8',
      description: 'Ideal for birthdays, anniversaries, and special gatherings',
      items: [
        'Appetizer sampler plate',
        'Choice of two main courses',
        'Multiple sides & accompaniments',
        'Dessert trio selection',
        'Coffee & tea service',
        'Personalized table presentation'
      ]
    },
    {
      name: 'Business Lunch',
      price: '$75 per person',
      servings: 'For 6+',
      description: 'Perfect for executive meetings and business entertaining',
      items: [
        'Selection of premium proteins',
        'Light appetizers',
        'Gourmet side dishes',
        'Fresh seasonal salad',
        'Artisanal bread selection',
        'Beverage service included'
      ]
    },
    {
      name: 'Grand Celebration',
      price: 'Custom pricing',
      servings: 'For 20+',
      description: 'Comprehensive experience for large celebrations and events',
      items: [
        'Multiple main course selections',
        'Appetizer & starter station',
        'Premium sides & accompaniments',
        'Dessert selections',
        'Full beverage service',
        'Professional event coordination'
      ]
    }
  ]

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
            Special Menu Kits
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Pre-curated menus designed for every occasion and celebration
          </p>
        </div>
      </section>

      {/* Menu Kits Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {kits.map((kit, index) => (
              <div
                key={index}
                className="bg-white rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300 overflow-hidden"
              >
                <div className="h-2 bg-gray-900" />
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {kit.name}
                  </h3>
                  <p className="text-gray-700 font-semibold text-sm mb-2">
                    {kit.servings}
                  </p>
                  <p className="text-gray-900 font-bold text-lg mb-4">
                    {kit.price}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 border-t border-gray-200 pt-4">
                    {kit.description}
                  </p>
                  <h4 className="text-gray-900 font-bold mb-4">Includes:</h4>
                  <ul className="space-y-3">
                    {kit.items.map((item, i) => (
                      <li key={i} className="flex gap-3 items-start text-sm text-gray-600">
                        <Check size={16} className="text-gray-900 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Options Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Custom Menu Kits
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Vegetarian Collection',
                description: 'Curated vegetarian options showcasing our mastery of plant-based preparations and artisanal techniques.'
              },
              {
                title: 'Seafood Selection',
                description: 'Premium seafood-focused menus featuring fresh, responsibly sourced fish and shellfish preparations.'
              },
              {
                title: 'Chef&apos;s Tasting',
                description: 'Multi-course tasting menu showcasing seasonal ingredients and our culinary philosophy.'
              }
            ].map((option, index) => (
              <div
                key={index}
                className="bg-gray-50 p-8 rounded-lg border border-gray-200 hover:border-gray-300 text-center"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {option.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {option.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customization Info */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">
            Fully Customizable
          </h2>
          <p className="text-lg text-gray-600 mb-12 leading-relaxed">
            All menu kits can be customized to accommodate dietary preferences, allergies, and special requests. Work with our culinary team to create the perfect menu for your occasion.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-lg transition-all duration-300 group"
          >
            Contact Us to Customize
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center text-white space-y-8">
          <h2 className="text-4xl font-bold">
            Ready to Celebrate?
          </h2>
          <p className="text-lg text-gray-300">
            Reserve your menu kit and create an unforgettable dining experience
          </p>
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 group"
          >
            Book Your Menu
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </main>
  )
}
