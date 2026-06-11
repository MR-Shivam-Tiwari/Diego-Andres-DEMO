import Link from 'next/link'
import { Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-50 to-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-gray-900">
              Diego Andres
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Contemporary fine dining celebrating artisanal cuisine, seasonal ingredients, and curated dining experiences for every occasion.
            </p>
            <div className="flex gap-3 pt-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-700 flex items-center justify-center transition-colors duration-300">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-700 flex items-center justify-center transition-colors duration-300">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="1.5"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.5"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-gray-900 mb-6 text-sm uppercase tracking-wider">Explore</h4>
            <ul className="space-y-3">
              {[
                { href: '/', label: 'Home' },
                { href: '/menu', label: 'Menu' },
                { href: '/about', label: 'About Us' },
                { href: '/booking', label: 'Book Table' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-600 hover:text-orange-600 transition-colors text-sm font-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-bold text-gray-900 mb-6 text-sm uppercase tracking-wider">Hours</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2 text-gray-600">
                <span className="font-semibold text-gray-900 min-w-20 text-xs">Mon - Thu</span>
                <span className="font-light">5 PM - 11 PM</span>
              </li>
              <li className="flex gap-2 text-gray-600">
                <span className="font-semibold text-gray-900 min-w-20 text-xs">Fri - Sat</span>
                <span className="font-light">5 PM - 12 AM</span>
              </li>
              <li className="flex gap-2 text-gray-600">
                <span className="font-semibold text-gray-900 min-w-20 text-xs">Sunday</span>
                <span className="font-light">5 PM - 10:30 PM</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-gray-900 mb-6 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3 text-gray-600">
                <Phone size={16} className="text-gray-700 flex-shrink-0 mt-0.5" />
                <span>+1 (415) 892-3456</span>
              </li>
              <li className="flex gap-3 text-gray-600">
                <Mail size={16} className="text-gray-700 flex-shrink-0 mt-0.5" />
                <span>reservations@diegoandres.com</span>
              </li>
              <li className="flex gap-3 text-gray-600">
                <MapPin size={16} className="text-gray-700 flex-shrink-0 mt-0.5" />
                <span>428 Market Street, San Francisco</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-200 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-500 text-xs text-center sm:text-left">
            &copy; 2024 Diego Andres. All rights reserved.
          </p>
          <div className="flex gap-6 mt-6 sm:mt-0 text-xs text-gray-500">
            <a href="#" className="hover:text-gray-700 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-700 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
