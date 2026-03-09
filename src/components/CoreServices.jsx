import React from 'react'
import { Link } from "react-router-dom";

const services = [
  {
    icon: '☀️',
    iconBg: 'bg-orange-100',
    title: 'Solar Installation',
    description:
      'Professional solar panel installation for residential and commercial properties. Reduce energy costs and embrace sustainable power.',
    features: ['Complete system design', 'Quality panels & inverters', 'Maintenance & support'],
  },
  {
    icon: '💧',
    iconBg: 'bg-blue-100',
    title: 'Borehole & Water Treatment',
    description:
      'Expert borehole drilling and water treatment solutions. Access clean, reliable water for your property with our comprehensive services.',
    features: ['Borehole drilling & casing', 'Water purification systems', 'Pump installation'],
  },
  {
    icon: '⚡',
    iconBg: 'bg-yellow-100',
    title: 'Domestic Wiring',
    description:
      'Complete electrical wiring and installation services for homes. Safe, compliant, and efficient electrical solutions.',
    features: ['Full house rewiring', 'Circuit board upgrades', 'Safety inspections'],
  },
];

const CoreServices = () => {
  return (
    <section className="bg-white py-20 px-8">
      {/* Header */}
      <div className="text-center mb-14 max-w-2xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Services</h2>
        <p className="text-gray-500 text-lg leading-relaxed">
          Comprehensive installation and maintenance solutions tailored to your needs
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-2xl p-8 flex flex-col gap-5 hover:shadow-md transition-shadow"
          >
            {/* Icon */}
            <div className={`w-14 h-14 ${service.iconBg} rounded-xl flex items-center justify-center text-2xl`}>
              {service.icon}
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold text-gray-900">{service.title}</h3>

            {/* Description */}
            <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>

            {/* Feature List */}
            <ul className="flex flex-col gap-2.5">
              {service.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2.5 text-sm text-gray-700">
                  <span className="text-green-500 text-base">✅</span>
                  {feature}
                </li>
              ))}
            </ul>

            {/* Learn More */}
            <Link
              to="/services"
              className="mt-auto text-blue-600 font-semibold text-sm hover:text-blue-800 transition-colors flex items-center gap-1"
            >
              Learn More <span>→</span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CoreServices;