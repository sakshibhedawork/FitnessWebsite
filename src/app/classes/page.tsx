import ClassSchedule from '@/components/ClassSchedule';

export default function Classes() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-black via-gray-900 to-red-900 py-20">
        <div className="max-w-7xl mx-auto px-4 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Fitness <span className="text-red-500">Classes</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            Join our energizing group classes led by expert instructors. From high-intensity workouts to relaxing yoga sessions.
          </p>
        </div>
      </section>

      {/* Class Schedule */}
      <ClassSchedule />
    </div>
  );
}
