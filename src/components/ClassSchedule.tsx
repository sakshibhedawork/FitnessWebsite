'use client';

import { Clock, User, MapPin, Calendar, Filter, ChevronLeft, ChevronRight, FlameIcon, HeartIcon } from 'lucide-react';
import { useState } from 'react';

export default function ClassSchedule() {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const schedule = {
    Monday: [
      { time: '6:00 AM', class: 'HIIT Bootcamp', instructor: 'Mike Rodriguez', location: 'Studio A', duration: '45 min', category: 'High Intensity', difficulty: 'Advanced', spots: 12 },
      { time: '9:00 AM', class: 'Yoga Flow', instructor: 'Emily Chen', location: 'Studio B', duration: '60 min', category: 'Yoga', difficulty: 'Beginner', spots: 8 },
      { time: '12:00 PM', class: 'Strength Training', instructor: 'Sarah Johnson', location: 'Main Floor', duration: '50 min', category: 'Strength', difficulty: 'Intermediate', spots: 15 },
      { time: '6:00 PM', class: 'CrossFit', instructor: 'Mike Rodriguez', location: 'Studio A', duration: '60 min', category: 'High Intensity', difficulty: 'Advanced', spots: 10 },
      { time: '7:30 PM', class: 'Zumba', instructor: 'Maria Santos', location: 'Studio B', duration: '45 min', category: 'Dance', difficulty: 'Beginner', spots: 20 }
    ],
    Tuesday: [
      { time: '6:30 AM', class: 'Pilates', instructor: 'Emily Chen', location: 'Studio B', duration: '50 min', category: 'Pilates', difficulty: 'Intermediate', spots: 12 },
      { time: '9:30 AM', class: 'Senior Fitness', instructor: 'David Thompson', location: 'Studio C', duration: '45 min', category: 'Low Impact', difficulty: 'Beginner', spots: 15 },
      { time: '12:30 PM', class: 'Boxing', instructor: 'Tony Garcia', location: 'Studio A', duration: '45 min', category: 'Boxing', difficulty: 'Intermediate', spots: 16 },
      { time: '5:30 PM', class: 'Spinning', instructor: 'Lisa Chen', location: 'Cycle Studio', duration: '45 min', category: 'Cardio', difficulty: 'Intermediate', spots: 25 },
      { time: '7:00 PM', class: 'Yoga Restore', instructor: 'Emily Chen', location: 'Studio B', duration: '75 min', category: 'Yoga', difficulty: 'Beginner', spots: 12 }
    ],
    Wednesday: [
      { time: '6:00 AM', class: 'HIIT Bootcamp', instructor: 'Mike Rodriguez', location: 'Studio A', duration: '45 min', category: 'High Intensity', difficulty: 'Advanced', spots: 12 },
      { time: '10:00 AM', class: 'Aqua Fitness', instructor: 'Jennifer Lee', location: 'Pool', duration: '45 min', category: 'Low Impact', difficulty: 'Beginner', spots: 20 },
      { time: '12:00 PM', class: 'Functional Training', instructor: 'Sarah Johnson', location: 'Main Floor', duration: '50 min', category: 'Strength', difficulty: 'Intermediate', spots: 18 },
      { time: '6:00 PM', class: 'CrossFit', instructor: 'Mike Rodriguez', location: 'Studio A', duration: '60 min', category: 'High Intensity', difficulty: 'Advanced', spots: 10 },
      { time: '7:30 PM', class: 'Dance Cardio', instructor: 'Maria Santos', location: 'Studio B', duration: '50 min', category: 'Dance', difficulty: 'Intermediate', spots: 18 }
    ],
    Thursday: [
      { time: '6:30 AM', class: 'Yoga Flow', instructor: 'Emily Chen', location: 'Studio B', duration: '60 min', category: 'Yoga', difficulty: 'Beginner', spots: 8 },
      { time: '9:00 AM', class: 'TRX Training', instructor: 'Tony Garcia', location: 'Studio C', duration: '45 min', category: 'Strength', difficulty: 'Intermediate', spots: 12 },
      { time: '12:30 PM', class: 'Kickboxing', instructor: 'Mike Rodriguez', location: 'Studio A', duration: '50 min', category: 'Boxing', difficulty: 'Intermediate', spots: 14 },
      { time: '5:30 PM', class: 'Spinning', instructor: 'Lisa Chen', location: 'Cycle Studio', duration: '45 min', category: 'Cardio', difficulty: 'Intermediate', spots: 25 },
      { time: '7:00 PM', class: 'Strength & Conditioning', instructor: 'Sarah Johnson', location: 'Main Floor', duration: '55 min', category: 'Strength', difficulty: 'Advanced', spots: 16 }
    ],
    Friday: [
      { time: '6:00 AM', class: 'HIIT Express', instructor: 'Mike Rodriguez', location: 'Studio A', duration: '30 min', category: 'High Intensity', difficulty: 'Intermediate', spots: 15 },
      { time: '9:30 AM', class: 'Pilates Mat', instructor: 'Emily Chen', location: 'Studio B', duration: '50 min', category: 'Pilates', difficulty: 'Beginner', spots: 12 },
      { time: '12:00 PM', class: 'Circuit Training', instructor: 'Sarah Johnson', location: 'Main Floor', duration: '45 min', category: 'Strength', difficulty: 'Intermediate', spots: 20 },
      { time: '5:00 PM', class: 'Happy Hour HIIT', instructor: 'Tony Garcia', location: 'Studio A', duration: '45 min', category: 'High Intensity', difficulty: 'Intermediate', spots: 18 },
      { time: '6:30 PM', class: 'Zumba Party', instructor: 'Maria Santos', location: 'Studio B', duration: '60 min', category: 'Dance', difficulty: 'Beginner', spots: 25 }
    ],
    Saturday: [
      { time: '8:00 AM', class: 'Weekend Warrior', instructor: 'Mike Rodriguez', location: 'Studio A', duration: '60 min', category: 'High Intensity', difficulty: 'Advanced', spots: 14 },
      { time: '9:30 AM', class: 'Yoga Basics', instructor: 'Emily Chen', location: 'Studio B', duration: '75 min', category: 'Yoga', difficulty: 'Beginner', spots: 15 },
      { time: '11:00 AM', class: 'Family Fitness', instructor: 'Sarah Johnson', location: 'Main Floor', duration: '45 min', category: 'Low Impact', difficulty: 'Beginner', spots: 30 },
      { time: '2:00 PM', class: 'Open Gym', instructor: 'Various', location: 'All Areas', duration: '3 hours', category: 'Open Access', difficulty: 'All Levels', spots: 100 }
    ],
    Sunday: [
      { time: '9:00 AM', class: 'Sunday Stretch', instructor: 'Emily Chen', location: 'Studio B', duration: '60 min', category: 'Yoga', difficulty: 'Beginner', spots: 12 },
      { time: '10:30 AM', class: 'Gentle Yoga', instructor: 'Jennifer Lee', location: 'Studio C', duration: '75 min', category: 'Yoga', difficulty: 'Beginner', spots: 10 },
      { time: '2:00 PM', class: 'Open Gym', instructor: 'Various', location: 'All Areas', duration: '4 hours', category: 'Open Access', difficulty: 'All Levels', spots: 100 }
    ]
  };

  const days = Object.keys(schedule);
  const categories = ['All', 'High Intensity', 'Yoga', 'Strength', 'Dance', 'Cardio', 'Boxing', 'Pilates', 'Low Impact'];

  const filteredClasses = selectedCategory === 'All' 
    ? schedule[selectedDay as keyof typeof schedule]
    : schedule[selectedDay as keyof typeof schedule].filter(item => item.category === selectedCategory);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'High Intensity': return <span className="inline-flex items-center justify-center w-8 h-8 bg-red-100 text-red-600 rounded-full"><FlameIcon size={20} /></span>;
      case 'Yoga': return <span className="inline-flex items-center justify-center w-8 h-8 bg-gray-100 text-green-600 rounded-full"><User size={20} /></span>;
      case 'Strength': return <span className="inline-flex items-center justify-center w-8 h-8 bg-gray-100 text-blue-600 rounded-full"><strong>ST</strong></span>;
      case 'Dance': return <span className="inline-flex items-center justify-center w-8 h-8 bg-gray-100 text-pink-600 rounded-full"><strong>DA</strong></span>;
      case 'Cardio': return <span className="inline-flex items-center justify-center w-8 h-8 bg-gray-100 text-red-400 rounded-full"><HeartIcon size={20} /></span>;
      case 'Boxing': return <span className="inline-flex items-center justify-center w-8 h-8 bg-gray-100 text-yellow-600 rounded-full"><strong>BX</strong></span>;
      case 'Pilates': return <span className="inline-flex items-center justify-center w-8 h-8 bg-gray-100 text-purple-600 rounded-full"><strong>PL</strong></span>;
      case 'Low Impact': return <span className="inline-flex items-center justify-center w-8 h-8 bg-gray-100 text-green-400 rounded-full"><strong>LI</strong></span>;
      default: return <span className="inline-flex items-center justify-center w-8 h-8 bg-gray-100 text-gray-400 rounded-full"><strong>CL</strong></span>;
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Class <span className="text-red-500">Schedule</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Join our diverse range of fitness classes designed for all levels. 
            From high-intensity workouts to relaxing yoga sessions, we have something for everyone.
          </p>
        </div>

        {/* Interactive Day Selector */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedDay === day
                    ? 'bg-red-500 text-white shadow-lg transform scale-105'
                    : 'bg-white text-gray-700 hover:bg-red-50 hover:text-red-500 shadow-md'
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2">
            <Filter size={20} className="text-gray-600 mr-2 mt-2" />
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-black text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Day Classes */}
        <div className="mb-12">
          <div className="bg-gradient-to-r from-red-500 to-red-600 text-white p-6 rounded-t-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold">{selectedDay}</h3>
                <p className="text-red-100">{filteredClasses.length} classes available</p>
              </div>
              <Calendar size={32} className="text-red-200" />
            </div>
          </div>

          <div className="bg-white rounded-b-2xl shadow-xl overflow-hidden">
            {filteredClasses.length === 0 ? (
              <div className="p-12 text-center">
                <p className="text-gray-500 text-lg">No classes found for the selected category.</p>
                <button 
                  onClick={() => setSelectedCategory('All')}
                  className="mt-4 px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                >
                  View All Classes
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                {filteredClasses.map((classItem, index) => (
                  <div
                    key={index}
                    className="group bg-gradient-to-br from-white to-gray-50 rounded-xl p-6 border border-gray-100 hover:border-red-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-3xl">{getCategoryIcon(classItem.category)}</div>
                      <div className={`px-3 py-1 rounded-full text-xs font-bold ${getDifficultyColor(classItem.difficulty)}`}>
                        {classItem.difficulty}
                      </div>
                    </div>

                    <div className="flex items-center text-red-500 mb-3">
                      <Clock size={16} className="mr-2" />
                      <span className="font-bold text-lg">{classItem.time}</span>
                      <span className="ml-auto text-sm text-gray-500">{classItem.duration}</span>
                    </div>

                    <h4 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-red-600 transition-colors">
                      {classItem.class}
                    </h4>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-gray-600">
                        <User size={14} className="mr-2 text-red-400" />
                        <span className="text-sm">{classItem.instructor}</span>
                      </div>
                      
                      <div className="flex items-center text-gray-600">
                        <MapPin size={14} className="mr-2 text-red-400" />
                        <span className="text-sm">{classItem.location}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-gray-500">Available spots:</span>
                      <span className={`font-bold ${
                        classItem.spots <= 5 ? 'text-red-500' : 'text-green-500'
                      }`}>
                        {classItem.spots}
                      </span>
                    </div>

                    <div className="mb-3">
                      <span className="inline-block bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">
                        {classItem.category}
                      </span>
                    </div>

                    <button className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg">
                      Book Now
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white border border-gray-200 text-gray-900 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center">
            <div className="text-3xl font-bold mb-2">50+</div>
            <div className="text-gray-500 text-sm">Classes Per Week</div>
          </div>
          <div className="bg-white border border-gray-200 text-gray-900 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center">
            <div className="text-3xl font-bold mb-2">8</div>
            <div className="text-gray-500 text-sm">Class Categories</div>
          </div>
          <div className="bg-white border border-gray-200 text-gray-900 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center">
            <div className="text-3xl font-bold mb-2">24/7</div>
            <div className="text-gray-500 text-sm">Online Booking</div>
          </div>
          <div className="bg-white border border-gray-200 text-gray-900 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center">
            <div className="text-3xl font-bold mb-2">300+</div>
            <div className="text-gray-500 text-sm">Monthly Classes</div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-gray-900 to-black text-white p-8 rounded-2xl text-center shadow-2xl">
          <h3 className="text-3xl font-bold mb-4">Ready to Join a Class?</h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            New to group fitness? Try your first class free with any membership! 
            Our expert instructors will guide you every step of the way.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-red-600 hover:bg-red-700 text-white py-4 px-8 rounded-lg font-semibold transition-all duration-300 text-lg transform hover:scale-105 shadow-lg">
              Book Free Trial Class
            </button>
            <button className="border-2 border-white hover:bg-white hover:text-black text-white py-4 px-8 rounded-lg font-semibold transition-all duration-300 text-lg">
              View Full Schedule
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
