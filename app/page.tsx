"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, Phone, Clock, Star } from "lucide-react";
import { useState, useEffect } from "react";

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div
              className={`space-y-8 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
            >
              <div>
                <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight mb-6 tracking-tight">
                  Contemporary fine dining at its finest
                </h1>
              </div>
              <p className="text-xl text-gray-600 leading-relaxed max-w-lg font-light">
                Discover artisanal cuisine crafted with seasonal ingredients and
                impeccable technique. Diego Andres offers refined dining
                experiences for discerning palates and memorable occasions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="/booking"
                  className="inline-flex items-center justify-center px-8 py-3 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-lg transition-all duration-300 group hover:shadow-lg hover:-translate-y-0.5"
                >
                  Reserve Table
                  <ArrowRight
                    size={18}
                    className="ml-2 group-hover:translate-x-1 transition-transform"
                  />
                </Link>
                <Link
                  href="/menu"
                  className="inline-flex items-center justify-center px-8 py-3 border-2 border-gray-300 hover:border-gray-700 text-gray-900 font-semibold rounded-lg transition-all duration-300 hover:bg-gray-50"
                >
                  Explore Menu
                </Link>
              </div>
              <div className="flex items-center gap-3 pt-4">
                <Clock size={18} className="text-gray-600" />
                <span className="text-sm text-gray-600 font-light">
                  Open Tuesday–Sunday • 5 PM - 11 PM
                </span>
              </div>
            </div>

            <div
              className={`relative h-96 md:h-full min-h-96 rounded-2xl overflow-hidden transition-all duration-1000 group ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
              style={{ transitionDelay: "200ms" }}
            >
              <Image
                src="https://plus.unsplash.com/premium_photo-1682097304375-2de9b40b0119?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Q29udGVtcG9yYXJ5JTIwZmluZSUyMGRpbmluZ3xlbnwwfHwwfHx8MA%3D%3D"
                alt="Contemporary fine dining at Diego Andres restaurant"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-black/10 via-transparent to-black/20" />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🍽️",
                title: "Curated Menus",
                description:
                  "Seasonal offerings with carefully selected ingredients and thoughtful preparation.",
              },
              {
                icon: "🍷",
                title: "Wine Program",
                description:
                  "Hand-picked selection of wines and beverages to enhance your dining experience.",
              },
              {
                icon: "✨",
                title: "Impeccable Service",
                description:
                  "Attentive hospitality that anticipates your needs and celebrates your occasion.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className={`text-center transition-all duration-700 hover:translate-y--2 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${300 + index * 100}ms` }}
              >
                <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dishes Preview */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
              Signature Selections
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light">
              Our most celebrated dishes, crafted with precision and passion
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Pan-Seared Diver Scallops",
                description:
                  "Caught fresh daily, served with seasonal vegetables and beurre blanc",
                image:
                  "https://images.unsplash.com/photo-1605759758891-430e7885631b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8UGFuLVNlYXJlZCUyMERpdmVyJTIwU2NhbGxvcHN8ZW58MHx8MHx8fDA%3D",
                price: "38",
              },
              {
                name: "Heritage Duck Breast",
                description:
                  "Perfectly rendered skin, accompanied by cherry gastrique and crispy polenta",
                image:
                  "https://images.unsplash.com/photo-1706586347466-ea6a52021fa1?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fEhlcml0YWdlJTIwRHVjayUyMEJyZWFzdHxlbnwwfHwwfHx8MA%3D%3D",
                price: "45",
              },
              {
                name: "Dry-Aged Ribeye",
                description:
                  "18-month aged beef, finished with herb butter and hand-cut fries",
                image:
                  "https://images.unsplash.com/photo-1608877906601-33195b1dc2cb?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fERyeS1BZ2VkJTIwUmliZXllfGVufDB8fDB8fHww",
                price: "52",
              },
            ].map((dish, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-gray-400 transition-all duration-500 group hover:shadow-xl ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-12"
                }`}
                style={{ transitionDelay: `${600 + index * 100}ms` }}
              >
                <div className="relative h-60 w-full overflow-hidden bg-gray-200">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {dish.name}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4 font-light">
                    {dish.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-900">
                      ${dish.price}
                    </span>
                    <Star size={18} className="text-amber-400 fill-amber-400" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-8 py-3 border-2 border-gray-900 text-gray-900 font-semibold rounded-lg hover:bg-gray-900 hover:text-white transition-all duration-300 group"
            >
              View Full Menu
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
              Our Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light">
              From intimate dinners to grand celebrations, we create
              unforgettable experiences
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Dine with Us",
                description:
                  "Experience our seasonal menu in an intimate, refined setting designed for your comfort.",
                link: "/menu",
                color:
                  "bg-blue-50 border-blue-200 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-100",
              },
              {
                title: "Private Events",
                description:
                  "Host your wedding, corporate gathering, or celebration in our elegant venues.",
                link: "/banquet",
                color:
                  "bg-emerald-50 border-emerald-200 hover:border-emerald-400 hover:shadow-lg hover:shadow-emerald-100",
              },
              {
                title: "Catering Services",
                description:
                  "Bring our culinary expertise to your venue or event with custom menus.",
                link: "/catering",
                color:
                  "bg-amber-50 border-amber-200 hover:border-amber-400 hover:shadow-lg hover:shadow-amber-100",
              },
              {
                title: "Gallery & Moments",
                description:
                  "Explore the ambiance and memories created at Diego Andres through our curated gallery.",
                link: "/gallery",
                color:
                  "bg-rose-50 border-rose-200 hover:border-rose-400 hover:shadow-lg hover:shadow-rose-100",
              },
            ].map((service, index) => (
              <Link
                key={index}
                href={service.link}
                className={`p-10 rounded-xl border-2 transition-all duration-500 group cursor-pointer ${service.color} ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-12"
                }`}
                style={{ transitionDelay: `${800 + index * 80}ms` }}
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-700 mb-6 font-light">
                  {service.description}
                </p>
                <div className="flex items-center text-gray-900 font-semibold group-hover:translate-x-2 transition-transform">
                  Learn more <ArrowRight size={18} className="ml-2" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Atmosphere Showcase */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
              Experience the Ambiance
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light">
              Sophisticated elegance meets warm hospitality in our thoughtfully
              designed spaces
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div
              className={`relative h-96 md:h-full min-h-96 rounded-xl overflow-hidden group ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: "400ms" }}
            >
              <Image
                src="https://images.unsplash.com/photo-1776993298422-3e8c397d0235?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fEVsZWdhbnQlMjBkaW5pbmclMjByb29tfGVufDB8fDB8fHww"
                alt="Elegant dining room at Diego Andres"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
            </div>

            <div
              className={`space-y-6 transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
              style={{ transitionDelay: "600ms" }}
            >
              <h3 className="text-3xl font-bold text-gray-900 tracking-tight">
                Where passion meets plate
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed font-light">
                Diego Andres is built on a commitment to culinary excellence.
                Our chef-driven approach celebrates seasonal ingredients,
                refined techniques, and thoughtful presentation. Every detail
                matters—from the ambiance to the service to the final
                presentation on the plate.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed font-light">
                Our dining room is an extension of our culinary philosophy:
                sophisticated, welcoming, and designed to make every guest feel
                cherished. Whether you're celebrating a milestone or enjoying a
                quiet evening out, our team ensures an experience that nourishes
                both body and soul.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gray-900 text-gray-900 font-semibold rounded-lg hover:bg-gray-900 hover:text-white transition-all duration-300 group mt-4"
              >
                Read Our Story
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
              Guest Experiences
            </h2>
            <p className="text-lg text-gray-600 font-light">
              What our guests say about dining at Diego Andres
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote:
                  "An exceptional dining experience. The attention to detail in both the food and service was remarkable. We&apos;ll be back.",
                author: "Sarah M.",
                role: "San Francisco",
              },
              {
                quote:
                  "The seasonal menu is a masterclass in cuisine. Every dish told a story and delighted our palates. Highly recommended.",
                author: "Michael T.",
                role: "East Bay",
              },
              {
                quote:
                  "We celebrated our anniversary here and it was perfect. The chef&apos;s tasting menu was unforgettable. Thank you.",
                author: "Jennifer K.",
                role: "Marin County",
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className={`bg-gray-50 rounded-xl p-8 border border-gray-200 hover:border-gray-300 transition-all duration-500 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-12"
                }`}
                style={{ transitionDelay: `${1000 + index * 100}ms` }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed font-light italic">
                  "{testimonial.quote}"
                </p>
                <div className="border-t border-gray-200 pt-4">
                  <p className="font-semibold text-gray-900">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-gray-600 font-light">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 bg-gray-50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
              Get in Touch
            </h2>
            <p className="text-lg text-gray-600 font-light">
              Ready to experience Diego Andres? Contact us or reserve your table
              today.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { icon: Phone, label: "Call Us", value: "+1 (415) 892-3456" },
              {
                icon: MapPin,
                label: "Visit Us",
                value: "428 Market Street\nSan Francisco",
              },
              {
                icon: Clock,
                label: "Hours",
                value: "Tue–Sun: 5–11 PM\nClosed Mondays",
              },
            ].map((contact, index) => {
              const IconComponent = contact.icon;
              return (
                <div
                  key={index}
                  className={`bg-white p-10 rounded-xl border border-gray-200 hover:border-gray-400 text-center transition-all duration-500 hover:shadow-lg ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-12"
                  }`}
                  style={{ transitionDelay: `${1300 + index * 100}ms` }}
                >
                  <IconComponent
                    size={40}
                    className="mx-auto mb-4 text-gray-900"
                  />
                  <p className="font-semibold text-gray-900 mb-2">
                    {contact.label}
                  </p>
                  <p className="text-gray-600 font-light whitespace-pre-line">
                    {contact.value}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center px-10 py-4 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-lg transition-all duration-300 gap-2 group hover:shadow-lg hover:-translate-y-0.5"
            >
              Reserve Your Table
              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
