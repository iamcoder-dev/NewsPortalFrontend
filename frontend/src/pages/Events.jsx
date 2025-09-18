import { useState } from 'react';

const Events = () => {
  // State for active event category
  const [activeCategory, setActiveCategory] = useState('upcoming');
  
  // Sample data - in a real app, this would come from props or API
  const upcomingEvents = [
    { 
      id: 1,
      date: 'Oct 15, 2023',
      time: '9:00 AM - 2:00 PM',
      title: 'Annual Science Fair', 
      description: 'Students showcase their scientific projects and experiments. Open to all parents and visitors.',
      location: 'School Gymnasium',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
      category: 'academic',
      featured: true
    },
    { 
      id: 2,
      date: 'Oct 22, 2023',
      time: '6:00 PM - 8:00 PM',
      title: 'Parent-Teacher Conference', 
      description: 'Opportunity for parents to meet with teachers and discuss student progress.',
      location: 'Classrooms',
      image: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
      category: 'academic',
      featured: false
    },
    { 
      id: 3,
      date: 'Nov 5, 2023',
      time: '4:00 PM - 6:00 PM',
      title: 'Basketball Championship', 
      description: 'Our team faces rivals in the regional championship finals. Come support our players!',
      location: 'School Stadium',
      image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1190&q=80',
      category: 'sports',
      featured: true
    },
    { 
      id: 4,
      date: 'Nov 12, 2023',
      time: '10:00 AM - 12:00 PM',
      title: 'Art Exhibition Opening', 
      description: 'View exceptional student artwork from our visual arts program. Light refreshments served.',
      location: 'School Art Gallery',
      image: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80',
      category: 'arts',
      featured: false
    },
    { 
      id: 5,
      date: 'Dec 3, 2023',
      time: '7:00 PM - 9:00 PM',
      title: 'Winter Concert', 
      description: 'Our music students perform seasonal favorites and classical pieces.',
      location: 'Auditorium',
      image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
      category: 'arts',
      featured: true
    },
    { 
      id: 6,
      date: 'Dec 15, 2023',
      time: 'All Day',
      title: 'Last Day of Semester', 
      description: 'End of semester celebrations and early dismissal at 1:00 PM.',
      location: 'School-wide',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
      category: 'academic',
      featured: false
    }
  ];

  const pastEvents = [
    { 
      id: 1,
      date: 'Sept 10, 2023',
      title: 'Back to School Night', 
      description: 'Parents visited classrooms and met the teachers for the new school year.',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
      category: 'academic'
    },
    { 
      id: 2,
      date: 'Aug 25, 2023',
      title: 'Sports Day', 
      description: 'Annual inter-house competitions with various athletic events.',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
      category: 'sports'
    },
    { 
      id: 3,
      date: 'July 15, 2023',
      title: 'Science Olympiad', 
      description: 'Our team competed in the regional science olympiad, winning 3 gold medals.',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
      category: 'academic'
    },
    { 
      id: 4,
      date: 'June 5, 2023',
      title: 'Art Festival', 
      description: 'Week-long celebration of student artistic talents across all mediums.',
      image: 'https://images.unsplash.com/photo-1563089145-599997674d42?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
      category: 'arts'
    },
    { 
      id: 5,
      date: 'May 20, 2023',
      title: 'Spring Music Concert', 
      description: 'Performances by choir, band, and orchestra students.',
      image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
      category: 'arts'
    },
    { 
      id: 6,
      date: 'Apr 12, 2023',
      title: 'Community Service Day', 
      description: 'Students volunteered at local organizations and community projects.',
      image: 'https://images.unsplash.com/photo-1582211594533-268f4feb57cb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80',
      category: 'community'
    }
  ];

  const annualEvents = [
    {
      title: 'Annual Sports Day',
      month: 'August',
      description: 'A day of athletic competitions between houses, featuring track and field events, relays, and team games.',
      image: 'https://images.unsplash.com/photo-1552667466-07770ae110d0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
      highlights: ['Inter-house competitions', 'Track and field events', 'Award ceremony']
    },
    {
      title: 'Cultural Festival',
      month: 'February',
      description: 'Celebration of diverse cultures through performances, food, and exhibitions showcasing our multicultural community.',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
      highlights: ['Cultural performances', 'International food fair', 'Traditional attire showcase']
    },
    {
      title: 'Graduation Ceremony',
      month: 'June',
      description: 'Formal ceremony to celebrate and honor our graduating students as they complete their educational journey with us.',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80',
      highlights: ['Valedictorian address', 'Diploma distribution', 'Alumni welcome']
    }
  ];

  // Filter events based on active category
  const filteredEvents = activeCategory === 'upcoming' ? upcomingEvents : pastEvents;

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="relative py-20 bg-blue-900 text-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">School Events</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Discover upcoming events, relive past moments, and learn about our annual traditions.
          </p>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Upcoming Events</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event) => (
              <div 
                key={event.id} 
                className={`bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:scale-105 ${
                  event.featured ? 'border-t-4 border-orange-500' : ''
                }`}
              >
                <div className="relative">
                  <img src={event.image} alt={event.title} className="w-full h-48 object-cover" />
                  {event.featured && (
                    <div className="absolute top-4 right-4 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      Featured
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                    </svg>
                    {event.date}
                  </div>
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    {event.time}
                  </div>
                  <h3 className="text-xl font-semibold text-blue-800 mb-2">{event.title}</h3>
                  <p className="text-gray-600 mb-4">{event.description}</p>
                  <div className="flex items-center text-sm text-gray-500 mb-4">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                    {event.location}
                  </div>
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Categories Navigation */}
      <section className="py-10 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setActiveCategory('upcoming')}
              className={`px-6 py-3 rounded-full font-semibold transition-colors ${
                activeCategory === 'upcoming'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-blue-600 hover:bg-gray-200'
              }`}
            >
              Upcoming Events
            </button>
            <button
              onClick={() => setActiveCategory('past')}
              className={`px-6 py-3 rounded-full font-semibold transition-colors ${
                activeCategory === 'past'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-blue-600 hover:bg-gray-200'
              }`}
            >
              Past Events Gallery
            </button>
          </div>
        </div>
      </section>

      {/* Past Events Gallery */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Past Events Gallery</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pastEvents.map((event) => (
              <div key={event.id} className="group relative overflow-hidden rounded-xl cursor-pointer">
                <img 
                  src={event.image} 
                  alt={event.title} 
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="text-white text-sm mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {event.date}
                    </div>
                    <h3 className="text-white font-semibold text-lg">{event.title}</h3>
                    <p className="text-white text-sm mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {event.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300">
              View Full Gallery
            </button>
          </div>
        </div>
      </section>

      {/* Annual Events */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Annual Events & Traditions</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {annualEvents.map((event, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border-l-4 border-blue-500">
                <div className="mb-4">
                  <div className="bg-blue-600 text-white text-sm font-bold px-3 py-1 rounded-full inline-block">
                    {event.month}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-blue-800 mb-3">{event.title}</h3>
                <p className="text-gray-700 mb-4">{event.description}</p>
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-2">Event Highlights:</h4>
                  <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                    {event.highlights.map((highlight, i) => (
                      <li key={i}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calendar CTA */}
      <section className="py-16 px-4 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Never Miss an Event</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Download our full academic calendar or subscribe to our event notifications.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-blue-700 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center justify-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
              </svg>
              Download Calendar
            </button>
            <button className="bg-transparent border-2 border-white hover:bg-white/10 font-bold py-3 px-8 rounded-lg transition duration-300">
              Subscribe to Updates
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;