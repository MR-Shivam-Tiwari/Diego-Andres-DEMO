'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('appetizers')

  const menuCategories = {
    appetizers: {
      title: 'Starters & Small Plates',
      description: 'Begin your culinary journey with our carefully crafted opening selections',
      image: 'https://images.unsplash.com/photo-1769675796232-4bfedc9edd82?q=80&w=2075&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      dishes: [
        {
          name: 'House-Cured Salmon',
          description: 'Herb-cured salmon with crème fraîche, capers, and house-baked bread',
          price: '$16'
        },
        {
          name: 'Burrata & Heirloom Tomatoes',
          description: 'Creamy burrata with seasonal tomatoes, basil oil, and sea salt',
          price: '$14'
        },
        {
          name: 'Seared Diver Scallops',
          description: 'Pan-seared scallops with brown butter, lemon, and microgreens',
          price: '$18'
        },
        {
          name: 'Beef Carpaccio',
          description: 'Thin-sliced premium beef with capers, shallots, and arugula',
          price: '$15'
        },
        {
          name: 'Foie Gras Terrine',
          description: 'Silky foie gras with brioche toast and fig compote',
          price: '$22'
        },
        {
          name: 'Grilled Shrimp Skewers',
          description: 'Gulf shrimp with chimichurri and charred lemon',
          price: '$13'
        }
      ]
    },
    mains: {
      title: 'Main Courses',
      description: 'Expertly prepared proteins and artisanal sides',
      image: 'https://images.unsplash.com/photo-1625862692743-3f57873bb37c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      dishes: [
        {
          name: 'Pan-Seared Halibut',
          description: 'Wild-caught halibut with saffron beurre blanc, seasonal vegetables',
          price: '$48'
        },
        {
          name: 'Grass-Fed Beef Filet',
          description: 'Center-cut filet with shallot jus, truffle mashed potatoes, and charred asparagus',
          price: '$52'
        },
        {
          name: 'Herb-Brined Chicken Breast',
          description: 'Roasted chicken with spring vegetables, cider gastrique, and root vegetables',
          price: '$38'
        },
        {
          name: 'Pan-Seared Duck Breast',
          description: 'Crispy-skinned duck with cherry gastrique, wild mushrooms, and roasted root vegetables',
          price: '$46'
        },
        {
          name: 'Slow-Roasted Short Ribs',
          description: 'Braised short ribs with red wine sauce, creamy polenta, and seasonal greens',
          price: '$50'
        },
        {
          name: 'Lobster Tail',
          description: 'Grilled lobster tail with saffron butter, haricots verts, and new potatoes',
          price: '$54'
        }
      ]
    },
    sides: {
      title: 'Sides & Accompaniments',
      description: 'Thoughtfully prepared vegetables and starches',
      image: 'https://plus.unsplash.com/premium_photo-1683657860906-d49d1bb37aab?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      dishes: [
        {
          name: 'Truffle Mashed Potatoes',
          description: 'Creamy potatoes with black truffle and parmesan',
          price: '$12'
        },
        {
          name: 'Charred Seasonal Vegetables',
          description: 'Market-fresh vegetables with garlic and herb oil',
          price: '$11'
        },
        {
          name: 'Wild Mushroom Risotto',
          description: 'Creamy arborio rice with porcini and fresh herbs',
          price: '$13'
        },
        {
          name: 'Haricots Verts with Toasted Almonds',
          description: 'French green beans with sliced almonds and butter',
          price: '$10'
        },
        {
          name: 'Roasted Heirloom Carrots',
          description: 'Whole roasted carrots with caraway and herb butter',
          price: '$9'
        },
        {
          name: 'Burrata Salad',
          description: 'Mixed greens with burrata, seasonal vegetables, and house vinaigrette',
          price: '$14'
        }
      ]
    },
    desserts: {
      title: 'Desserts',
      description: 'Sweet conclusions to your dining experience',
      image: 'https://plus.unsplash.com/premium_photo-1667546202654-e7574a20872c?q=80&w=2073&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      dishes: [
        {
          name: 'Dark Chocolate Torte',
          description: 'Rich chocolate cake with vanilla bean ice cream and berry compote',
          price: '$12'
        },
        {
          name: 'Lemon Tart',
          description: 'Bright lemon curd tart with candied zest and whipped cream',
          price: '$11'
        },
        {
          name: 'Crème Brûlée',
          description: 'Classic custard with caramelized sugar and vanilla bean',
          price: '$10'
        },
        {
          name: 'Seasonal Fruit Pavlova',
          description: 'Crisp meringue with fresh whipped cream and seasonal berries',
          price: '$11'
        },
        {
          name: 'Flourless Chocolate Cake',
          description: 'Decadent gluten-free chocolate cake with whipped cream',
          price: '$12'
        },
        {
          name: 'Cheese Board',
          description: 'Curated selection of artisanal cheeses with bread and fruit',
          price: '$18'
        }
      ]
    },
    beverages: {
      title: 'Wines & Beverages',
      description: 'Thoughtfully curated selection to complement your meal',
      image: 'https://plus.unsplash.com/premium_photo-1682097091093-dd18b37764a5?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8V2luZXMlMjAlMjYlMjBCZXZlcmFnZXMlMjB3aWRlfGVufDB8fDB8fHww',
      dishes: [
        {
          name: 'Wine Selection',
          description: 'Curated wines from around the world—ask your server for pairings',
          price: 'From $12'
        },
        {
          name: 'Craft Cocktails',
          description: 'House-crafted cocktails created with premium spirits and fresh ingredients',
          price: 'From $11'
        },
        {
          name: 'Sparkling Water',
          description: 'Premium sparkling water with fresh fruit and herbs',
          price: '$6'
        },
        {
          name: 'Fresh-Pressed Juices',
          description: 'Daily fresh juices made with seasonal produce',
          price: '$8'
        },
        {
          name: 'Specialty Coffee',
          description: 'Espresso, cappuccino, and other premium coffee drinks',
          price: 'From $5'
        },
        {
          name: 'Artisanal Tea',
          description: 'Selection of loose-leaf teas and herbal infusions',
          price: 'From $5'
        }
      ]
    }
  }

  const categories = [
    { key: 'appetizers', label: 'Starters' },
    { key: 'mains', label: 'Mains' },
    { key: 'sides', label: 'Sides' },
    { key: 'desserts', label: 'Desserts' },
    { key: 'beverages', label: 'Beverages' }
  ]

  const currentCategory = menuCategories[activeCategory as keyof typeof menuCategories]

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
            Our Menu
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Seasonal offerings crafted with premium ingredients and refined techniques
          </p>
        </div>
      </section>

      {/* Menu Navigation */}
      <section className="sticky top-16 z-40 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto py-4">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-6 py-2 rounded-lg font-medium whitespace-nowrap transition-all duration-300 text-sm ${activeCategory === cat.key
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {currentCategory.image && (
            <div className="relative h-64 sm:h-80 rounded-lg overflow-hidden mb-12">
              <Image
                src={currentCategory.image}
                alt={currentCategory.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 56vw"
              />
            </div>
          )}
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-3">
              {currentCategory.title}
            </h2>
            <p className="text-gray-600 text-lg">
              {currentCategory.description}
            </p>
          </div>

          <div className="space-y-8">
            {currentCategory.dishes.map((dish, index) => (
              <div
                key={index}
                className="pb-8 border-b border-gray-200 last:border-0"
              >
                <div className="flex justify-between items-start gap-4 mb-3">
                  <h3 className="text-xl font-bold text-gray-900 flex-1">
                    {dish.name}
                  </h3>
                  <span className="text-xl font-bold text-gray-900 flex-shrink-0">
                    {dish.price}
                  </span>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {dish.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dietary Info */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-600 text-sm">
            Please inform your server of any dietary restrictions or allergies. We&apos;re happy to accommodate special requests.
          </p>
        </div>
      </section>

      {/* Menu Kit CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Special Menu Kits
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Pre-selected menus for every occasion, from intimate dinners to grand celebrations
          </p>
          <Link
            href="/menu-kit"
            className="inline-flex items-center gap-2 px-8 py-3 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-lg transition-all duration-300 group"
          >
            Explore Kits
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Reservation CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Reserve Your Table
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Experience Diego Andres with a reservation
          </p>
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-lg transition-all duration-300 group"
          >
            Book Now
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </main>
  )
}
