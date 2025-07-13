'use client';

import { ArrowRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative h-screen bg-gradient-to-br from-black via-gray-900 to-red-900 flex items-center justify-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, type: 'spring', stiffness: 80 }}
          className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight"
        >
          TRANSFORM YOUR
          <span className="text-red-500 block">BODY & MIND</span>
        </motion.h1>
        <motion.p
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.15, type: 'spring', stiffness: 80 }}
          className="text-xl md:text-2xl mb-8 text-gray-300 max-w-2xl mx-auto"
        >
          Join the ultimate fitness community and unleash your potential with our
          state-of-the-art equipment, expert trainers, and motivating environment.
        </motion.p>
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3, type: 'spring', stiffness: 80 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105">
            START YOUR JOURNEY
            <ArrowRight size={20} />
          </button>
          <button className="border-2 border-white hover:bg-white hover:text-black text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center gap-2">
            WATCH PROMO
            <Play size={20} />
          </button>
        </motion.div>
        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 mt-12">
          <div className="text-center">
            <div className="text-3xl font-bold text-red-500">500+</div>
            <div className="text-gray-300">Members</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-red-500">50+</div>
            <div className="text-gray-300">Classes</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-red-500">10+</div>
            <div className="text-gray-300">Expert Trainers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-red-500">24/7</div>
            <div className="text-gray-300">Access</div>
          </div>
        </div>
      </div>
      {/* Animated Background Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-red-500 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute bottom-32 right-16 w-16 h-16 bg-red-500 rounded-full opacity-30 animate-pulse animation-delay-1000"></div>
      <div className="absolute top-1/2 right-8 w-12 h-12 bg-red-500 rounded-full opacity-25 animate-pulse animation-delay-2000"></div>
    </section>
  );
}
