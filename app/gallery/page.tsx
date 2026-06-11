'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Cuisine', 'Ambiance', 'Events']

  // Gallery items with real Unsplash images curated for a fine dining restaurant
  const galleryItems = [
    {
      id: 1,
      category: 'Cuisine',
      title: 'Seared Scallops with Citrus Emulsion',
      image: 'https://plus.unsplash.com/premium_photo-1673108852141-e8c3c22a4a22?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      alt: 'Elegantly plated seared scallops with citrus emulsion'
    },
    {
      id: 2,
      category: 'Ambiance',
      title: 'Contemporary Dining Room',
      image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&h=600&fit=crop',
      alt: 'Modern fine dining restaurant interior with ambient lighting'
    },
    {
      id: 3,
      category: 'Cuisine',
      title: 'Pan-Seared Duck Breast',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop',
      alt: 'Perfectly cooked duck breast with seasonal vegetables'
    },
    {
      id: 4,
      category: 'Events',
      title: 'Private Dinner Event',
      image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800&h=600&fit=crop',
      alt: 'Intimate private dining event setup'
    },
    {
      id: 5,
      category: 'Cuisine',
      title: 'Delicate Appetizer Course',
      image: 'https://plus.unsplash.com/premium_photo-1755705514871-f2111dadefa3?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8RGVsaWNhdGUlMjBBcHBldGl6ZXIlMjBDb3Vyc2V8ZW58MHx8MHx8fDA%3D',
      alt: 'Artistic appetizer plating with garnishes'
    },
    {
      id: 6,
      category: 'Ambiance',
      title: 'Bar & Lounge Area',
      image: 'https://images.unsplash.com/photo-1777063660133-bb6854a4fecc?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      alt: 'Elegant bar area with mood lighting'
    },
    {
      id: 7,
      category: 'Events',
      title: 'Wedding Reception',
      image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800&h=600&fit=crop',
      alt: 'Beautiful wedding reception setup'
    },
    {
      id: 8,
      category: 'Cuisine',
      title: 'Seasonal Vegetable Course',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop',
      alt: 'Artfully arranged seasonal vegetables'
    },
    {
      id: 9,
      category: 'Ambiance',
      title: 'Main Dining Space',
      image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&h=600&fit=crop',
      alt: 'Spacious main dining room with elegant decor'
    },
    {
      id: 10,
      category: 'Cuisine',
      title: 'Dessert Presentation',
      image: 'https://images.unsplash.com/photo-1704930137927-748f02be57bb?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      alt: 'Exquisite dessert with artistic presentation'
    },
    {
      id: 11,
      category: 'Events',
      title: 'Corporate Gala',
      image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800&h=600&fit=crop',
      alt: 'Formal corporate event in private space'
    },
    {
      id: 12,
      category: 'Ambiance',
      title: 'Outdoor Terrace',
      image: 'https://images.unsplash.com/photo-1600210492090-a159ffa3aeaf?q=80&w=1674&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      alt: 'Beautiful outdoor terrace dining area'
    }
  ]

  const filtered = selectedCategory === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === selectedCategory)

  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
            Gallery
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore the ambiance, cuisine, and moments at Diego Andres
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="sticky top-16 z-40 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto py-4 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2 rounded-lg font-medium whitespace-nowrap transition-all duration-300 text-sm ${selectedCategory === cat
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 auto-rows-max">
            {filtered.map((item, index) => (
              <div
                key={item.id}
                className={`group relative rounded-lg overflow-hidden bg-gray-200 cursor-pointer transition-all duration-300 hover:shadow-xl ${
                  // Vary grid positions for masonry-like effect
                  index % 4 === 0 ? 'lg:col-span-2 lg:row-span-2' : ''
                  }`}
              >
                <div className="relative w-full h-64 md:h-72 lg:h-80">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1536px) 33vw, 25vw"
                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div>
                    <p className="text-white font-semibold text-lg mb-1">
                      {item.title}
                    </p>
                    <p className="text-gray-200 text-sm">
                      {item.category}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Follow Our Story
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            More moments and inspiration on Instagram
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 px-8 py-3 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-lg transition-all duration-300 group"
          >
            @diegoandresrestaurant
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center text-white space-y-6">
          <h2 className="text-4xl font-bold">
            Make Your Moment
          </h2>
          <p className="text-lg text-gray-300">
            Reserve your table and create memories at Diego Andres
          </p>
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 group"
          >
            Reserve Now
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </main>
  )
}
