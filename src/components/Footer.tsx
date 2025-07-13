'use client';

import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand & Description */}
          <div className="md:col-span-1">
            <div className="text-3xl font-bold text-red-500 mb-4">FitnessPro</div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Transform your body and mind with our state-of-the-art facilities, 
              expert trainers, and supportive community. Your fitness journey starts here.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
                <Twitter size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
                <Youtube size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-red-500 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-red-500 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/classes" className="text-gray-300 hover:text-red-500 transition-colors">
                  Classes
                </Link>
              </li>
              <li>
                <Link href="/trainers" className="text-gray-300 hover:text-red-500 transition-colors">
                  Trainers
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-gray-300 hover:text-red-500 transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-red-500 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-4">Services</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Personal Training</li>
              <li>Group Classes</li>
              <li>Nutrition Coaching</li>
              <li>Strength Training</li>
              <li>Cardio Equipment</li>
              <li>24/7 Access</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <MapPin size={20} className="text-red-500 mr-3 mt-1 flex-shrink-0" />
                <div className="text-gray-300">
                  <div>123 Fitness Street</div>
                  <div>Health City, HC 12345</div>
                </div>
              </div>
              
              <div className="flex items-center">
                <Phone size={20} className="text-red-500 mr-3" />
                <span className="text-gray-300">(555) 123-4567</span>
              </div>
              
              <div className="flex items-center">
                <Mail size={20} className="text-red-500 mr-3" />
                <span className="text-gray-300">info@fitnesspro.com</span>
              </div>
              
              <div className="flex items-start">
                <Clock size={20} className="text-red-500 mr-3 mt-1 flex-shrink-0" />
                <div className="text-gray-300">
                  <div className="font-semibold mb-1">Hours:</div>
                  <div>Mon-Fri: 5:00 AM - 11:00 PM</div>
                  <div>Sat-Sun: 6:00 AM - 10:00 PM</div>
                  <div className="text-red-500 text-sm mt-1">24/7 Access for Premium Members</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
            <p className="text-gray-300 mb-6">
              Subscribe to our newsletter for fitness tips, class updates, and special offers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:border-red-500 focus:outline-none"
              />
              <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2024 FitnessPro. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
