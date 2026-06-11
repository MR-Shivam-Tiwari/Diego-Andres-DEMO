'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Award, Users, Heart, Utensils, ArrowRight } from 'lucide-react'

export default function About() {
  const milestones = [
    { year: '2018', event: 'Diego Andres established with a vision for refined fine dining' },
    { year: '2019', event: 'Opened first location featuring seasonal menus and curated wine program' },
    { year: '2021', event: 'Expanded to private dining and comprehensive catering services' },
    { year: '2024', event: 'Recognized as a premier destination for contemporary cuisine' }
  ]

  const values = [
    {
      icon: Utensils,
      title: 'Culinary Artistry',
      description: 'Commitment to refined technique, seasonal ingredients, and thoughtful presentation in every dish.'
    },
    {
      icon: Heart,
      title: 'Genuine Hospitality',
      description: 'Attentive service that anticipates your needs and celebrates every moment spent with us.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Relentless pursuit of perfection in ingredient selection, technique, and every detail.'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Supporting local producers and creating a welcoming space for meaningful gatherings.'
    }
  ]

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
            About Diego Andres
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A contemporary fine dining restaurant dedicated to culinary excellence and hospitality
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900">
                Our Vision
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Diego Andres was founded on a simple belief: that dining should be an art form. We celebrate seasonal ingredients, refined techniques, and the craft of hospitality. Every plate reflects our dedication to culinary excellence.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We believe great dining is about more than food—it&apos;s about creating moments that matter. Whether you&apos;re celebrating a milestone or enjoying an evening with those you love, we&apos;re honored to be part of your story.
              </p>
            </div>

            <div className="relative h-96 md:h-full min-h-96 rounded-lg overflow-hidden">
              <Image
                src="https://media.istockphoto.com/id/901138212/photo/handsome-mature-man-tasting-red-wine.webp?a=1&b=1&s=612x612&w=0&k=20&c=en-gEoTzfnwGGWTfS9M39wZF_1VRqucpMADbvIR9r7g="
                alt="Chef at work in the kitchen preparing fine dining cuisine"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Our Values
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300"
                >
                  <div className="inline-block p-3 bg-gray-100 rounded-lg mb-4">
                    <Icon size={24} className="text-gray-900" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {value.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Our Journey
          </h2>

          <div className="space-y-8">
            {milestones.map((item, index) => (
              <div
                key={index}
                className="flex gap-6"
              >
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-gray-900 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {item.year.slice(-2)}
                  </div>
                  {index !== milestones.length - 1 && (
                    <div className="absolute top-12 left-1/2 transform -translate-x-1/2 w-0.5 h-16 bg-gray-300" />
                  )}
                </div>
                <div className="pt-2">
                  <p className="font-bold text-gray-900">{item.year}</p>
                  <p className="text-gray-600 mt-1">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-6">
            Meet Our Leadership
          </h2>
          <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto mb-16">
            Experienced culinary and hospitality professionals dedicated to excellence
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Chef Diego Andres', role: 'Executive Chef & Founder', bio: 'Classically trained chef with 25 years of experience at distinguished restaurants across Europe and North America.', image: 'https://plus.unsplash.com/premium_photo-1687697861242-03e99059e833?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Q2hlZnxlbnwwfHwwfHx8MA%3D%3D' },
              { name: 'Sarah Martinez', role: 'General Manager', bio: 'Hospitality leader committed to creating warm, attentive service and memorable experiences for every guest.', image: 'https://plus.unsplash.com/premium_photo-1661306523131-f45383aff4e0?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8R2VuZXJhbCUyME1hbmFnZXJ8ZW58MHx8MHx8fDA%3D' },
              { name: 'James Chen', role: 'Sommelier & Beverage Director', bio: 'Certified sommelier with expertise in wine and craft beverage pairings that complement contemporary cuisine.', image: 'https://plus.unsplash.com/premium_photo-1661964016869-491574f2610b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8U29tbWVsaWVyJTIwJTI2JTIwQmV2ZXJhZ2UlMjBEaXJlY3RvcnxlbnwwfHwwfHx8MA%3D%3D' }
            ].map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-lg overflow-hidden border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300"
              >
                <div className="relative h-60 w-full">
                  <Image
                    src={member.image}
                    alt={`${member.name}, ${member.role}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
                  <p className="text-sm text-gray-700 font-semibold mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recognition */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Recognition
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              'Best Contemporary Fine Dining (2023)',
              'Excellence in Service (2023)',
              'Chef Excellence Nomination (2024)',
              'Best Wine Program (2023)',
              'Restaurant of the Year Finalist (2024)',
              'Sustainable Sourcing Award (2023)'
            ].map((award, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300 text-center"
              >
                <p className="text-gray-900 font-semibold text-sm">{award}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center text-white space-y-6">
          <h2 className="text-4xl font-bold">
            Experience Diego Andres
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Reserve your table and discover why fine dining at Diego Andres is an unforgettable experience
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
