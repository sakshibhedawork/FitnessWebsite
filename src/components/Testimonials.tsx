'use client';

import { Quote, Star } from 'lucide-react';
import Image from 'next/image';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Jessica Martinez",
      image: "https://plus.unsplash.com/premium_photo-1663045836063-b89d0223ef99?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z3ltJTIwcGVyc29ufGVufDB8fDB8fHww",
      rating: 5,
      text: "FitnessPro completely transformed my life! I lost 30 pounds in 6 months and gained so much confidence. The trainers are incredibly supportive and the community is amazing.",
      achievement: "Lost 30 lbs in 6 months",
      memberSince: "2023"
    },
    {
      id: 2,
      name: "Michael Chen",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      rating: 5,
      text: "As a busy professional, I needed a gym that could work with my schedule. The 24/7 access and flexible class times have been perfect. I've never been stronger!",
      achievement: "Increased strength by 40%",
      memberSince: "2022"
    },
    {
      id: 3,
      name: "Sarah Williams",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      rating: 5,
      text: "The yoga and wellness programs here are exceptional. Emily has helped me find balance in both my body and mind. I feel more centered and energized than ever.",
      achievement: "Improved flexibility & mindfulness",
      memberSince: "2023"
    },
    {
      id: 4,
      name: "David Rodriguez",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      rating: 5,
      text: "I was a complete beginner when I started. The staff took time to teach me proper form and create a plan that worked for me. Now I'm training for my first marathon!",
      achievement: "From beginner to marathon training",
      memberSince: "2022"
    },
    {
      id: 5,
      name: "Amanda Thompson",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      rating: 5,
      text: "The nutrition coaching program changed everything for me. Learning how to fuel my body properly has been just as important as the workouts. Highly recommend!",
      achievement: "Complete lifestyle transformation",
      memberSince: "2021"
    },
    {
      id: 6,
      name: "Robert Kim",
      image: "https://images.unsplash.com/photo-1750521280945-c533966f103c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Z3ltJTIwcGVyc29ufGVufDB8fDB8fHww",
      rating: 5,
      text: "The CrossFit program here is intense but incredibly rewarding. Mike pushes us to our limits while keeping everyone safe. I've achieved goals I never thought possible.",
      achievement: "Improved overall fitness by 60%",
      memberSince: "2022"
    }
  ];

  return (
    <section className="py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Success <span className="text-red-500">Stories</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Don&apos;t just take our word for it. Hear from our members who have transformed 
            their lives and achieved their fitness goals with FitnessPro.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-gray-900 rounded-lg p-6 hover:bg-gray-800 transition-colors duration-300 relative"
            >
              <Quote size={40} className="text-red-500 mb-4 opacity-50" />
              
              <div className="flex items-center mb-2">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-yellow-400 fill-current" />
                ))}
              </div>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                &quot;{testimonial.text}&quot;
              </p>
              
              <div className="flex items-center">
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  width={48}
                  height={48}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <div className="font-semibold text-white">{testimonial.name}</div>
                  <div className="text-red-500 text-sm font-medium">{testimonial.achievement}</div>
                  <div className="text-gray-400 text-xs">Member since {testimonial.memberSince}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-red-500 mb-2">95%</div>
            <div className="text-gray-300">Member Satisfaction</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-red-500 mb-2">1,000+</div>
            <div className="text-gray-300">Success Stories</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-red-500 mb-2">85%</div>
            <div className="text-gray-300">Goal Achievement Rate</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-red-500 mb-2">4.9/5</div>
            <div className="text-gray-300">Average Rating</div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <h3 className="text-3xl font-bold mb-4">Ready to Start Your Success Story?</h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of members who have transformed their lives at FitnessPro. 
            Your journey to a healthier, stronger you starts here.
          </p>
          <button className="bg-red-600 hover:bg-red-700 text-white py-3 px-8 rounded-lg font-semibold transition-colors duration-300 text-lg">
            Join Our Community
          </button>
        </div>
      </div>
    </section>
  );
}
