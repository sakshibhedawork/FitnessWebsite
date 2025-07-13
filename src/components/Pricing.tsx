'use client';

import { Check, Star } from 'lucide-react';

export default function Pricing() {
  const plans = [
    {
      name: "Basic",
      price: 39,
      period: "month",
      description: "Perfect for beginners starting their fitness journey",
      features: [
        "Access to gym equipment",
        "Locker room access",
        "Basic fitness assessment",
        "Mobile app access",
        "Community support"
      ],
      popular: false,
      buttonText: "Get Started",
      buttonClass: "bg-gray-800 hover:bg-gray-700"
    },
    {
      name: "Premium",
      price: 79,
      period: "month",
      description: "Most popular plan with comprehensive features",
      features: [
        "Everything in Basic",
        "Unlimited group classes",
        "2 personal training sessions/month",
        "Nutrition consultation",
        "Guest passes (2/month)",
        "Towel service",
        "24/7 access"
      ],
      popular: true,
      buttonText: "Most Popular",
      buttonClass: "bg-red-600 hover:bg-red-700"
    },
    {
      name: "Elite",
      price: 149,
      period: "month",
      description: "Premium experience with exclusive benefits",
      features: [
        "Everything in Premium",
        "Unlimited personal training",
        "Weekly nutrition coaching",
        "Body composition analysis",
        "Supplement consultation",
        "Priority class booking",
        "Massage therapy (2/month)",
        "VIP lounge access"
      ],
      popular: false,
      buttonText: "Go Elite",
      buttonClass: "bg-black hover:bg-gray-800"
    }
  ];

  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Choose Your <span className="text-red-500">Membership</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Flexible pricing plans designed to fit your lifestyle and fitness goals. 
            All memberships include access to our state-of-the-art facilities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl ${
                plan.popular ? 'ring-4 ring-red-500 scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-red-500 text-white text-center py-2 font-semibold">
                  <Star size={16} className="inline mr-1" fill="currentColor" />
                  MOST POPULAR
                </div>
              )}
              
              <div className={`p-8 ${plan.popular ? 'pt-16' : ''}`}>
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-black mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  
                  <div className="flex items-center justify-center mb-4">
                    <span className="text-5xl font-bold text-red-500">${plan.price}</span>
                    <span className="text-gray-600 ml-2">/{plan.period}</span>
                  </div>
                </div>
                
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check size={20} className="text-red-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button
                  className={`w-full text-white py-3 px-6 rounded-lg font-semibold transition-colors duration-300 ${plan.buttonClass}`}
                >
                  {plan.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-black mb-4">All Plans Include</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-gray-600">
              <div className="flex items-center justify-center">
                <Check size={20} className="text-red-500 mr-2" />
                <span>No enrollment fees</span>
              </div>
              <div className="flex items-center justify-center">
                <Check size={20} className="text-red-500 mr-2" />
                <span>Cancel anytime</span>
              </div>
              <div className="flex items-center justify-center">
                <Check size={20} className="text-red-500 mr-2" />
                <span>Free trial available</span>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-6">
            Not sure which plan is right for you? Try our 7-day free trial with any membership.
          </p>
          <button className="bg-red-600 hover:bg-red-700 text-white py-3 px-8 rounded-lg font-semibold transition-colors duration-300 text-lg">
            Start Free Trial
          </button>
        </div>
      </div>
    </section>
  );
}
