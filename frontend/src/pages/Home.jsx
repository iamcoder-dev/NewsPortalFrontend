import { useState, useEffect } from 'react';

const Home = () => {
  // State for testimonial carousel
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  
  // Sample data - in a real app, this would come from props or API
  const stats = [
    { number: '1,200+', label: 'Students', icon: '👨‍🎓' },
    { number: '85', label: 'Teachers', icon: '👩‍🏫' },
    { number: '25', label: 'Years', icon: '🏫' },
    { number: '50+', label: 'Awards', icon: '🏆' }
  ];
  
  const events = [
    { date: '15 Oct', title: 'Annual Sports Day', description: 'A day of sports and activities for all students.' },
    { date: '22 Oct', title: 'Science Fair', description: 'Showcasing student science projects and innovations.' },
    { date: '05 Nov', title: 'Parent-Teacher Meeting', description: 'Quarterly meeting between parents and teachers.' }
  ];
  
  const testimonials = [
    { 
      text: 'This school has provided an excellent environment for my child to grow both academically and socially.', 
      author: 'Sarah Johnson, Parent',
      role: 'Parent of Grade 5 Student'
    },
    { 
      text: 'The teachers are dedicated and the facilities are top-notch. Very happy with our choice of school.', 
      author: 'Michael Chen, Parent',
      role: 'Parent of Grade 8 Student'
    },
    { 
      text: 'I love going to school every day! The lessons are fun and my friends are awesome.', 
      author: 'Emma Rodriguez, Student',
      role: 'Grade 4 Student'
    }
  ];
  
  const quickLinks = [
    { title: 'Admissions', description: 'Learn about our enrollment process', icon: '📝', link: '/admissions' },
    { title: 'Events', description: 'See our upcoming events calendar', icon: '📅', link: '/events' },
    { title: 'News', description: 'Read the latest school news', icon: '📰', link: '/news' }
  ];

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-blue-900 text-white">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80')" }}
        ></div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Welcome to Excellence Academy</h1>
          <p className="text-xl md:text-2xl mb-8">Shaping futures through quality education and character building</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300 transform hover:scale-105">
              Apply Now
            </button>
            <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300 transform hover:scale-105">
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* About School Preview */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-900 mb-12">About Our School</h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-blue-800 mb-4">Our Mission</h3>
              <p className="text-gray-700 mb-6">
                To provide a nurturing and challenging learning environment that empowers students to become 
                lifelong learners and responsible global citizens. We focus on holistic development through 
                academic excellence, character education, and extracurricular opportunities.
              </p>
              
              <h3 className="text-2xl font-semibold text-blue-800 mb-4">Our Vision</h3>
              <p className="text-gray-700">
                To be a leading educational institution that inspires innovation, fosters creativity, and 
                cultivates leadership qualities in every student, preparing them for success in an ever-changing world.
              </p>
            </div>
            
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1769&q=80" 
                alt="Students in classroom" 
                className="w-full h-64 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-900 mb-12">Quick Links</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {quickLinks.map((link, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300 border border-gray-100 text-center">
                <div className="text-4xl mb-4">{link.icon}</div>
                <h3 className="text-xl font-semibold text-blue-800 mb-2">{link.title}</h3>
                <p className="text-gray-600 mb-4">{link.description}</p>
                <a href={link.link} className="text-blue-600 font-medium hover:text-blue-800 transition duration-300">
                  Learn more →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-blue-900 text-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">By The Numbers</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl md:text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Preview */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-900 mb-12">Upcoming Events</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <div key={index} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition duration-300">
                <div className="bg-orange-500 text-white text-center py-3">
                  <span className="font-bold text-xl">{event.date}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-blue-800 mb-2">{event.title}</h3>
                  <p className="text-gray-600 mb-4">{event.description}</p>
                  <button className="text-blue-600 font-medium hover:text-blue-800 transition duration-300">
                    View details →
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300">
              View All Events
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-900 mb-12">What Parents & Students Say</h2>
          
          <div className="relative bg-gray-50 p-8 md:p-12 rounded-xl shadow-md">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className={`transition-opacity duration-500 ${index === currentTestimonial ? 'opacity-100' : 'opacity-0 absolute top-0 left-0 w-full'}`}
              >
                <p className="text-xl italic text-gray-700 mb-6">"{testimonial.text}"</p>
                <div className="text-right">
                  <p className="font-semibold text-blue-800">{testimonial.author}</p>
                  <p className="text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            ))}
            
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full ${index === currentTestimonial ? 'bg-blue-600' : 'bg-gray-300'}`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4 bg-green-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Join Our Community?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Take the first step toward an exceptional educational experience for your child.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-green-700 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition duration-300 transform hover:scale-105">
              Apply Now
            </button>
            <button className="bg-transparent border-2 border-white hover:bg-white/10 font-bold py-3 px-8 rounded-lg transition duration-300 transform hover:scale-105">
              Schedule a Tour
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;