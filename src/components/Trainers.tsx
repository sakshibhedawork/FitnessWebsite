'use client';

import { Star, Award, Clock } from 'lucide-react';
import Image from 'next/image';

export default function Trainers() {
  const trainers = [
    {
      id: 1,
      name: "Sarah Johnson",
      title: "Head Personal Trainer",
      image: "https://images.unsplash.com/photo-1606902965551-dce093cda6e7?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Zml0bmVzcyUyMHRyYWluZXJ8ZW58MHx8MHx8fDA%3D",
      specialties: ["Strength Training", "Weight Loss", "Functional Fitness"],
      experience: "8 years",
      certifications: ["NASM-CPT", "CSCS", "Precision Nutrition L1"],
      bio: "Sarah specializes in helping clients build strength and confidence. With over 8 years of experience, she's helped hundreds of people transform their lives through fitness.",
      rating: 4.9,
      sessions: 1200
    },
    {
      id: 2,
      name: "Mike Rodriguez",
      title: "CrossFit & HIIT Specialist",
      image: "https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGZpdG5lc3MlMjB0cmFpbmVyfGVufDB8fDB8fHww",
      specialties: ["CrossFit", "HIIT", "Athletic Performance"],
      experience: "6 years",
      certifications: ["CrossFit L2", "ACSM-CPT", "FMS"],
      bio: "Mike brings high-energy workouts that push you to your limits. His background in competitive athletics helps him train clients for peak performance.",
      rating: 4.8,
      sessions: 950
    },
    {
      id: 3,
      name: "Emily Chen",
      title: "Yoga & Wellness Coach",
      image: "https://plus.unsplash.com/premium_photo-1665990294359-c0f5f151e8c6?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8eW9nYSUyMHRyYWluZXJ8ZW58MHx8MHx8fDA%3D",
      specialties: ["Yoga", "Pilates", "Mindfulness"],
      experience: "5 years",
      certifications: ["RYT-500", "Pilates Comprehensive", "Meditation Teacher"],
      bio: "Emily focuses on the mind-body connection, helping clients find balance through movement, breathing, and mindfulness practices.",
      rating: 5.0,
      sessions: 800
    },
    {
      id: 4,
      name: "David Thompson",
      title: "Nutrition & Lifestyle Coach",
      image: "https://images.unsplash.com/photo-1738523687231-dfe66743ab3d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTF8fE51dHJpdGlvbiUyMCUyNiUyMExpZmVzdHlsZSUyMENvYWNofGVufDB8fDB8fHww",
      specialties: ["Nutrition Coaching", "Body Composition", "Lifestyle Change"],
      experience: "7 years",
      certifications: ["Precision Nutrition L2", "NASM-CNC", "Behavior Change Specialist"],
      bio: "David helps clients create sustainable lifestyle changes through proper nutrition and habit formation. His holistic approach ensures long-term success.",
      rating: 4.9,
      sessions: 1100
    }
  ];

  return (
    <section className="py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Meet Our <span className="text-red-500">Expert Trainers</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Our certified trainers are passionate about helping you achieve your fitness goals. 
            Each brings unique expertise and years of experience to guide your journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {trainers.map((trainer) => (
            <div
              key={trainer.id}
              className="bg-gray-900 rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="md:flex">
                <div className="md:w-1/3">
                  <Image
                    src={trainer.image}
                    alt={trainer.name}
                    width={300}
                    height={256}
                    className="w-full h-64 md:h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <div className="md:w-2/3 p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">{trainer.name}</h3>
                      <p className="text-red-500 font-semibold">{trainer.title}</p>
                    </div>
                    
                    <div className="flex items-center text-yellow-400">
                      <Star size={16} fill="currentColor" />
                      <span className="ml-1 text-white">{trainer.rating}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-300 mb-4 text-sm leading-relaxed">{trainer.bio}</p>
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center text-sm">
                      <Award size={16} className="text-red-500 mr-2" />
                      <span className="text-gray-300">{trainer.experience} experience</span>
                    </div>
                    
                    <div className="flex items-center text-sm">
                      <Clock size={16} className="text-red-500 mr-2" />
                      <span className="text-gray-300">{trainer.sessions}+ sessions completed</span>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-sm text-gray-400 mb-2">Specialties:</p>
                    <div className="flex flex-wrap gap-2">
                      {trainer.specialties.map((specialty, index) => (
                        <span
                          key={index}
                          className="bg-red-600 text-white px-2 py-1 rounded text-xs"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <p className="text-sm text-gray-400 mb-2">Certifications:</p>
                    <p className="text-sm text-gray-300">{trainer.certifications.join(', ')}</p>
                  </div>
                  
                  <button className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg font-semibold transition-colors duration-300">
                    Book Session
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
