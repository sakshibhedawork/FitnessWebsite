import { Award, Users, Clock, Target, Heart, Shield } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: <Heart size={48} />,
      title: "Passion",
      description: "We're passionate about helping you achieve your fitness goals and live your best life."
    },
    {
      icon: <Users size={48} />,
      title: "Community",
      description: "Building a supportive community where everyone feels welcome and motivated to succeed."
    },
    {
      icon: <Award size={48} />,
      title: "Excellence",
      description: "Committed to providing the highest quality equipment, training, and customer service."
    },
    {
      icon: <Shield size={48} />,
      title: "Safety",
      description: "Your safety is our priority with clean facilities and proper equipment maintenance."
    }
  ];

  const stats = [
    { number: "2018", label: "Founded" },
    { number: "500+", label: "Members" },
    { number: "10,000+", label: "Classes Completed" },
    { number: "15+", label: "Expert Trainers" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-black via-gray-900 to-red-900 py-20">
        <div className="max-w-7xl mx-auto px-4 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About <span className="text-red-500">FitnessPro</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            More than just a gym - we're your partners in building a healthier, stronger, and more confident you.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-black mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Founded in 2018, FitnessPro began with a simple vision: to create a fitness community 
                  where everyone feels welcome, supported, and empowered to achieve their goals.
                </p>
                <p>
                  What started as a small neighborhood gym has grown into a premier fitness destination, 
                  but we've never forgotten our roots. We believe that fitness is not just about physical 
                  transformation—it's about building confidence, forming lasting friendships, and creating 
                  positive habits that extend far beyond the gym walls.
                </p>
                <p>
                  Today, we're proud to serve over 500 members with state-of-the-art equipment, 
                  expert trainers, and a community that celebrates every victory, no matter how big or small.
                </p>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                alt="Gym interior"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-black mb-8">Our Mission</h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            To provide an inclusive, supportive environment where individuals of all fitness levels 
            can access world-class facilities, expert guidance, and a motivating community to achieve 
            their health and wellness goals. We're committed to making fitness accessible, enjoyable, 
            and sustainable for everyone.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Our <span className="text-red-500">Values</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              These core values guide everything we do and shape the experience we create for our members.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center group">
                <div className="text-red-500 mb-4 flex justify-center group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                <p className="text-gray-300 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-red-600">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Leadership */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4">Leadership Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet the passionate leaders who are dedicated to making FitnessPro the best fitness community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
                alt="CEO"
                className="w-48 h-48 rounded-full mx-auto mb-6 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <h3 className="text-xl font-bold text-black mb-2">Alex Johnson</h3>
              <p className="text-red-500 font-semibold mb-4">CEO & Founder</p>
              <p className="text-gray-600">
                Former competitive athlete with 15+ years in fitness industry. 
                Passionate about creating inclusive fitness communities.
              </p>
            </div>

            <div className="text-center group">
              <img 
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
                alt="Head of Training"
                className="w-48 h-48 rounded-full mx-auto mb-6 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <h3 className="text-xl font-bold text-black mb-2">Maria Santos</h3>
              <p className="text-red-500 font-semibold mb-4">Head of Training</p>
              <p className="text-gray-600">
                Master's in Exercise Science with certifications in multiple disciplines. 
                Dedicated to trainer development and member success.
              </p>
            </div>

            <div className="text-center group">
              <img 
                src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
                alt="Operations Manager"
                className="w-48 h-48 rounded-full mx-auto mb-6 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <h3 className="text-xl font-bold text-black mb-2">James Chen</h3>
              <p className="text-red-500 font-semibold mb-4">Operations Manager</p>
              <p className="text-gray-600">
                Ensures smooth daily operations and exceptional member experience. 
                Background in business management and customer service excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gray-900 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-6">Ready to Join Our Community?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Experience the FitnessPro difference with our welcoming community, 
            expert trainers, and state-of-the-art facilities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-red-600 hover:bg-red-700 text-white py-3 px-8 rounded-lg font-semibold transition-colors duration-300 text-lg">
              Start Free Trial
            </button>
            <button className="border-2 border-white hover:bg-white hover:text-black text-white py-3 px-8 rounded-lg font-semibold transition-colors duration-300 text-lg">
              Schedule Tour
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
