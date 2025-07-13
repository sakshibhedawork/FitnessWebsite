'use client';

import { User, Users, Apple, Dumbbell, Clock, Target } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <User size={48} />,
      title: "Personal Training",
      description: "One-on-one sessions with certified trainers tailored to your fitness goals and schedule.",
      features: ["Customized workout plans", "Progress tracking", "Nutritional guidance"],
      price: "From $80/session"
    },
    {
      icon: <Users size={48} />,
      title: "Group Classes",
      description: "High-energy group workouts that motivate and challenge you alongside fellow fitness enthusiasts.",
      features: ["HIIT", "Yoga", "Spin", "Zumba", "CrossFit"],
      price: "Included in membership"
    },
    {
      icon: <Apple size={48} />,
      title: "Nutrition Coaching",
      description: "Expert nutritional guidance to complement your fitness journey and maximize results.",
      features: ["Meal planning", "Supplement advice", "Body composition analysis"],
      price: "From $60/session"
    },
    {
      icon: <Dumbbell size={48} />,
      title: "Strength Training",
      description: "Build muscle and increase power with our comprehensive strength training programs.",
      features: ["Progressive overload", "Form correction", "Equipment training"],
      price: "Included in membership"
    },
    {
      icon: <Clock size={48} />,
      title: "24/7 Access",
      description: "Train on your schedule with round-the-clock access to our fully equipped facility.",
      features: ["Keycard access", "Security monitored", "All equipment available"],
      price: "Premium membership"
    },
    {
      icon: <Target size={48} />,
      title: "Goal Setting",
      description: "Structured approach to achieving your fitness goals with regular check-ins and adjustments.",
      features: ["SMART goals", "Progress reviews", "Motivation support"],
      price: "Free consultation"
    }
  ];

  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Our <span className="text-red-500">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive fitness solutions designed to help you achieve your goals, 
            whether you&apos;re a beginner or an experienced athlete.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow duration-300 group hover:transform hover:scale-105"
            >
              <div className="text-red-500 mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-black mb-4">{service.title}</h3>
              
              <p className="text-gray-600 mb-6">{service.description}</p>
              
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <div className="text-xl font-bold text-red-500 mb-4">{service.price}</div>
              
              <button className="w-full bg-black hover:bg-red-600 text-white py-3 px-6 rounded-lg font-semibold transition-colors duration-300">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
