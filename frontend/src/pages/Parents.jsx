import { useState } from 'react';

const Parents = () => {
  // Sample data - in a real app, this would come from props or API
  const guidelines = [
    { 
      title: 'Attendance Policy', 
      description: 'Learn about our attendance requirements, late arrival procedures, and absence notification process.',
      icon: '📅'
    },
    { 
      title: 'Code of Conduct', 
      description: 'Understand the behavioral expectations for students and the role of parents in maintaining a positive school environment.',
      icon: '📝'
    },
    { 
      title: 'Dress Code', 
      description: 'Review the school uniform policy and dress code requirements for all students.',
      icon: '👔'
    },
    { 
      title: 'Homework Policy', 
      description: 'Information about homework expectations, support strategies, and communication with teachers.',
      icon: '📚'
    },
    { 
      title: 'Health & Safety', 
      description: 'Protocols for illness, medication administration, and emergency procedures.',
      icon: '🏥'
    },
    { 
      title: 'Communication Guidelines', 
      description: 'How and when to contact teachers, best methods for communication, and response time expectations.',
      icon: '📱'
    }
  ];

  const ptaMembers = [
    { 
      name: 'Jennifer Kim', 
      role: 'President', 
      img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=688&q=80',
      contact: 'pta.president@school.edu'
    },
    { 
      name: 'Michael Rodriguez', 
      role: 'Vice President', 
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
      contact: 'pta.vp@school.edu'
    },
    { 
      name: 'Sarah Johnson', 
      role: 'Treasurer', 
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=688&q=80',
      contact: 'pta.treasurer@school.edu'
    },
    { 
      name: 'David Chen', 
      role: 'Secretary', 
      img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
      contact: 'pta.secretary@school.edu'
    }
  ];

  const resources = [
    { 
      title: 'Parent Handbook', 
      description: 'Complete guide to school policies and procedures',
      format: 'PDF',
      size: '2.4 MB',
      icon: '📖'
    },
    { 
      title: 'School Calendar 2023-24', 
      description: 'Academic year calendar with holidays and important dates',
      format: 'PDF',
      size: '1.1 MB',
      icon: '📅'
    },
    { 
      title: 'Medical Authorization Form', 
      description: 'Required for administration of medication at school',
      format: 'DOC',
      size: '0.8 MB',
      icon: '🏥'
    },
    { 
      title: 'Field Trip Permission Slip', 
      description: 'Generic permission form for school trips',
      format: 'DOC',
      size: '0.9 MB',
      icon: '✈️'
    },
    { 
      title: 'Volunteer Application', 
      description: 'Application for parent volunteers',
      format: 'PDF',
      size: '1.2 MB',
      icon: '🤝'
    },
    { 
      title: 'Lunch Program Information', 
      description: 'Details about school meal programs and payment',
      format: 'PDF',
      size: '1.5 MB',
      icon: '🍎'
    }
  ];

  const events = [
    { 
      date: 'Oct 15', 
      day: 'Monday',
      time: '6:00 PM - 7:30 PM',
      title: 'PTA General Meeting', 
      description: 'Monthly PTA meeting to discuss upcoming events and school initiatives',
      location: 'School Auditorium'
    },
    { 
      date: 'Oct 22', 
      day: 'Monday',
      time: '5:30 PM - 7:00 PM',
      title: 'Parent-Teacher Conferences', 
      description: 'Fall parent-teacher conferences. Sign-up required.',
      location: 'Classrooms'
    },
    { 
      date: 'Nov 5', 
      day: 'Monday',
      time: '6:30 PM - 8:00 PM',
      title: 'College Planning Workshop', 
      description: 'Information session for parents of high school students',
      location: 'Library'
    },
    { 
      date: 'Nov 12', 
      day: 'Monday',
      time: '9:00 AM - 11:00 AM',
      title: 'Math Curriculum Night', 
      description: 'Learn about our math curriculum and how to support your child at home',
      location: 'Room 203'
    },
    { 
      date: 'Dec 3', 
      day: 'Monday',
      time: '6:00 PM - 8:00 PM',
      title: 'Winter Concert', 
      description: 'Annual winter performance by our music students',
      location: 'Auditorium'
    }
  ];

  const [activeResourceFilter, setActiveResourceFilter] = useState('all');

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="relative py-20 bg-blue-900 text-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Parents & Families</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Partnering with families to support student success and well-being.
          </p>
        </div>
      </section>

      {/* Parent Guidelines */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Parent Guidelines & Handbook</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {guidelines.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-500 transition-transform duration-300 hover:scale-105">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold text-blue-800 mb-2">{item.title}</h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <button className="text-blue-600 font-medium hover:text-blue-800 transition duration-300">
                  Read more →
                </button>
              </div>
            ))}
          </div>
          
          <div className="mt-12 bg-blue-100 p-8 rounded-xl text-center">
            <h3 className="text-2xl font-bold text-blue-800 mb-4">Download Full Parent Handbook</h3>
            <p className="text-gray-700 mb-6 max-w-3xl mx-auto">
              Access the complete parent handbook with all policies, procedures, and important information in one document.
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center">
              <span>Download Handbook</span>
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* PTA Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Parent Teacher Association</h2>
          
          <div className="bg-blue-50 p-8 rounded-xl mb-12">
            <h3 className="text-2xl font-bold text-blue-800 mb-4 text-center">About Our PTA</h3>
            <p className="text-gray-700 mb-6 text-center max-w-3xl mx-auto">
              Our PTA works to support the school community through fundraising, event planning, and fostering communication 
              between parents, teachers, and administration. All parents are encouraged to participate!
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300">
                Join the PTA
              </button>
              <button className="bg-white text-blue-600 hover:bg-blue-100 font-bold py-3 px-6 rounded-lg transition duration-300 border border-blue-600">
                Meeting Schedule
              </button>
            </div>
          </div>
          
          <h3 className="text-2xl font-bold text-center text-blue-800 mb-8">PTA Executive Board</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {ptaMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden text-center transition-transform duration-300 hover:scale-105">
                <img src={member.img} alt={member.name} className="w-full h-56 object-cover" />
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-blue-800">{member.name}</h3>
                  <p className="text-blue-600 font-medium">{member.role}</p>
                  <a href={`mailto:${member.contact}`} className="text-gray-600 text-sm block mt-2 hover:text-blue-600 transition duration-300">
                    {member.contact}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources & Downloads */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Resources & Downloads</h2>
          
          {/* Filter buttons */}
          <div className="flex flex-wrap justify-center mb-8 gap-2">
            <button
              onClick={() => setActiveResourceFilter('all')}
              className={`px-4 py-2 rounded-full font-medium transition-colors ${
                activeResourceFilter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-blue-600 hover:bg-blue-100'
              }`}
            >
              All Resources
            </button>
            <button
              onClick={() => setActiveResourceFilter('pdf')}
              className={`px-4 py-2 rounded-full font-medium transition-colors ${
                activeResourceFilter === 'pdf'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-blue-600 hover:bg-blue-100'
              }`}
            >
              PDF Documents
            </button>
            <button
              onClick={() => setActiveResourceFilter('doc')}
              className={`px-4 py-2 rounded-full font-medium transition-colors ${
                activeResourceFilter === 'doc'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-blue-600 hover:bg-blue-100'
              }`}
            >
              Editable Forms
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources
              .filter(resource => activeResourceFilter === 'all' || resource.format.toLowerCase() === activeResourceFilter)
              .map((resource, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md transition-transform duration-300 hover:scale-105">
                <div className="text-3xl mb-4">{resource.icon}</div>
                <h3 className="text-xl font-semibold text-blue-800 mb-2">{resource.title}</h3>
                <p className="text-gray-600 mb-4">{resource.description}</p>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-sm text-gray-500">{resource.format} • {resource.size}</span>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300 text-sm flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                    </svg>
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Parent Events & Meetings */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Upcoming Events & Meetings</h2>
          
          <div className="bg-gray-50 rounded-xl overflow-hidden shadow-md">
            {events.map((event, index) => (
              <div key={index} className={`p-6 border-b border-gray-200 last:border-b-0 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} transition-colors duration-300 hover:bg-blue-50`}>
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-1/4 mb-4 md:mb-0">
                    <div className="bg-blue-100 text-blue-800 rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold">{event.date}</div>
                      <div className="text-sm">{event.day}</div>
                      <div className="text-xs mt-1">{event.time}</div>
                    </div>
                  </div>
                  <div className="md:w-3/4">
                    <h3 className="text-xl font-semibold text-blue-800 mb-2">{event.title}</h3>
                    <p className="text-gray-600 mb-2">{event.description}</p>
                    <div className="flex items-center text-sm text-gray-500">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                      </svg>
                      {event.location}
                    </div>
                    <button className="mt-4 text-blue-600 font-medium hover:text-blue-800 transition duration-300 text-sm flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                      </svg>
                      Add to calendar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300">
              View Full Calendar
            </button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4 bg-green-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Stay Connected</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Sign up for our parent newsletter to receive updates, event reminders, and important announcements.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-grow px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button className="bg-white text-green-700 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition duration-300 whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Parents;