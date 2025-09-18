import { useState } from 'react';

const Students = () => {
  // State for gallery filter
  const [activeGallery, setActiveGallery] = useState('all');
  
  // Sample data - in a real app, this would come from props or API
  const studentLife = [
    { 
      title: 'Robotics Club', 
      description: 'Design, build and program robots for competitions', 
      icon: '🤖',
      members: 25,
      schedule: 'Tuesdays, 3:30 PM'
    },
    { 
      title: 'Debate Team', 
      description: 'Develop public speaking and critical thinking skills', 
      icon: '🎤',
      members: 18,
      schedule: 'Wednesdays, 4:00 PM'
    },
    { 
      title: 'Art Society', 
      description: 'Explore various art forms and techniques', 
      icon: '🎨',
      members: 32,
      schedule: 'Mondays, 3:30 PM'
    },
    { 
      title: 'Science Olympiad', 
      description: 'Prepare for regional and national science competitions', 
      icon: '🔬',
      members: 20,
      schedule: 'Thursdays, 4:00 PM'
    },
    { 
      title: 'Music Band', 
      description: 'Perform at school events and competitions', 
      icon: '🎵',
      members: 15,
      schedule: 'Fridays, 3:30 PM'
    },
    { 
      title: 'Community Service', 
      description: 'Organize volunteer activities and outreach programs', 
      icon: '🤝',
      members: 40,
      schedule: 'Monthly weekends'
    }
  ];

  const achievements = [
    { title: 'National Science Fair', result: '1st Place', students: 'Emma Chen, David Kim', year: '2023', icon: '🏆' },
    { title: 'Math Olympiad', result: '3 Gold Medals', students: 'Alex Johnson, Mia Wong, Ryan Patel', year: '2023', icon: '🥇' },
    { title: 'Robotics Competition', result: 'Regional Champions', students: 'Robotics Team', year: '2023', icon: '🏅' },
    { title: 'Debate Tournament', result: 'Best Speaker Award', students: 'Sophia Rodriguez', year: '2023', icon: '🎤' },
    { title: 'Art Exhibition', result: 'People\'s Choice Award', students: 'Olivia Thompson', year: '2023', icon: '🎨' },
    { title: 'Sports Championship', result: 'State Champions', students: 'Basketball Team', year: '2023', icon: '⚽' }
  ];

  const sports = [
    { name: 'Basketball', icon: '🏀', season: 'Winter', coach: 'Mr. Davis', achievements: 'State Champions 2023' },
    { name: 'Soccer', icon: '⚽', season: 'Fall', coach: 'Ms. Garcia', achievements: 'Regional Finalists 2023' },
    { name: 'Volleyball', icon: '🏐', season: 'Spring', coach: 'Mr. Wilson', achievements: 'District Champions 2023' },
    { name: 'Track & Field', icon: '🏃', season: 'Spring', coach: 'Ms. Parker', achievements: '5 State Records' },
    { name: 'Swimming', icon: '🏊', season: 'All Year', coach: 'Mr. Thompson', achievements: '10 Regional Qualifiers' },
    { name: 'Tennis', icon: '🎾', season: 'Fall', coach: 'Ms. Chen', achievements: 'Doubles State Champions' }
  ];

  const studentCouncil = [
    { name: 'Alex Johnson', role: 'President', grade: '12th', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80' },
    { name: 'Sophia Rodriguez', role: 'Vice President', grade: '11th', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=688&q=80' },
    { name: 'Ryan Patel', role: 'Secretary', grade: '12th', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80' },
    { name: 'Mia Wong', role: 'Treasurer', grade: '11th', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=688&q=80' }
  ];

  const galleryCategories = [
    { id: 'all', name: 'All Activities' },
    { id: 'sports', name: 'Sports' },
    { id: 'clubs', name: 'Clubs' },
    { id: 'events', name: 'Events' },
    { id: 'academics', name: 'Academics' }
  ];

  const galleryImages = [
    { id: 1, category: 'sports', src: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1190&q=80', title: 'Basketball Championship' },
    { id: 2, category: 'clubs', src: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80', title: 'Robotics Club' },
    { id: 3, category: 'events', src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80', title: 'Science Fair' },
    { id: 4, category: 'academics', src: 'https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1769&q=80', title: 'Classroom Learning' },
    { id: 5, category: 'sports', src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80', title: 'Soccer Practice' },
    { id: 6, category: 'events', src: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80', title: 'Art Exhibition' },
    { id: 7, category: 'clubs', src: 'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80', title: 'Debate Competition' },
    { id: 8, category: 'academics', src: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80', title: 'Computer Lab' }
  ];

  // Filter gallery images by category
  const filteredGallery = activeGallery === 'all' 
    ? galleryImages 
    : galleryImages.filter(image => image.category === activeGallery);

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="relative py-20 bg-blue-900 text-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Student Life at Excellence Academy</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Discover the vibrant community, activities, and opportunities that make our student experience exceptional.
          </p>
        </div>
      </section>

      {/* Student Life */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Student Life & Activities</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {studentLife.map((activity, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md transition-transform duration-300 hover:scale-105">
                <div className="text-4xl mb-4">{activity.icon}</div>
                <h3 className="text-xl font-semibold text-blue-800 mb-2">{activity.title}</h3>
                <p className="text-gray-600 mb-4">{activity.description}</p>
                <div className="border-t border-gray-100 pt-4">
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>{activity.members} members</span>
                    <span>{activity.schedule}</span>
                  </div>
                </div>
                <button className="mt-4 text-blue-600 font-medium hover:text-blue-800 transition duration-300">
                  Learn more →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements & Awards */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Student Achievements & Awards</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border-l-4 border-blue-500">
                <div className="text-3xl mb-4">{achievement.icon}</div>
                <h3 className="text-lg font-semibold text-blue-800">{achievement.title}</h3>
                <div className="text-xl font-bold text-blue-600 my-2">{achievement.result}</div>
                <p className="text-gray-700 mb-2">{achievement.students}</p>
                <div className="text-gray-500">{achievement.year}</div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 bg-green-50 p-8 rounded-xl text-center">
            <h3 className="text-2xl font-bold text-green-800 mb-4">Celebrating Excellence</h3>
            <p className="text-gray-700 mb-6 max-w-3xl mx-auto">
              Our students consistently excel in academic, artistic, and athletic pursuits at regional, 
              national, and international levels. We celebrate their hard work, dedication, and achievements.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-white p-4 rounded-lg">
                <div className="text-3xl font-bold text-green-600">50+</div>
                <div className="text-gray-600">National Awards</div>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <div className="text-3xl font-bold text-green-600">120+</div>
                <div className="text-gray-600">Regional Awards</div>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <div className="text-3xl font-bold text-green-600">85%</div>
                <div className="text-gray-600">Students in Clubs</div>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <div className="text-3xl font-bold text-green-600">30+</div>
                <div className="text-gray-600">Teams & Clubs</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sports & Competitions */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Sports & Competitions</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {sports.map((sport, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md text-center transition-transform duration-300 hover:scale-105">
                <div className="text-4xl mb-4">{sport.icon}</div>
                <h3 className="text-xl font-semibold text-blue-800 mb-2">{sport.name}</h3>
                <div className="text-gray-600 mb-2">Season: {sport.season}</div>
                <div className="text-gray-600 mb-4">Coach: {sport.coach}</div>
                <div className="bg-blue-50 text-blue-700 text-sm p-3 rounded-lg">
                  {sport.achievements}
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 bg-blue-100 p-8 rounded-xl">
            <h3 className="text-2xl font-bold text-blue-800 mb-4 text-center">Upcoming Games & Events</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-4 rounded-lg text-center">
                <div className="font-bold text-blue-800">Oct 15</div>
                <div className="text-gray-600">Basketball vs. Westside High</div>
                <div className="text-sm text-gray-500">Home, 4:30 PM</div>
              </div>
              <div className="bg-white p-4 rounded-lg text-center">
                <div className="font-bold text-blue-800">Oct 22</div>
                <div className="text-gray-600">Soccer Tournament</div>
                <div className="text-sm text-gray-500">Regional Stadium, 9:00 AM</div>
              </div>
              <div className="bg-white p-4 rounded-lg text-center">
                <div className="font-bold text-blue-800">Nov 5</div>
                <div className="text-gray-600">Swimming Championships</div>
                <div className="text-sm text-gray-500">City Aquatics Center, 10:00 AM</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Student Council */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Student Council & Leadership</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {studentCouncil.map((member, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden text-center transition-transform duration-300 hover:scale-105">
                <img src={member.img} alt={member.name} className="w-full h-56 object-cover" />
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-blue-800">{member.name}</h3>
                  <p className="text-blue-600 font-medium">{member.role}</p>
                  <p className="text-gray-600">{member.grade}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 bg-orange-50 p-8 rounded-xl">
            <h3 className="text-2xl font-bold text-orange-800 mb-4 text-center">Leadership Programs</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold text-orange-700 mb-2">Student Government</h4>
                <p className="text-gray-700">
                  Our student council represents the student body, organizes events, and works with school 
                  administration to improve student life and school policies.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-orange-700 mb-2">Peer Mentoring</h4>
                <p className="text-gray-700">
                  Upperclassmen mentor incoming students, providing guidance, academic support, and helping 
                  them adjust to school life and expectations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery of Activities */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Gallery of Student Activities</h2>
          
          {/* Gallery Filter */}
          <div className="flex flex-wrap justify-center mb-8 gap-2">
            {galleryCategories.map(category => (
              <button
                key={category.id}
                onClick={() => setActiveGallery(category.id)}
                className={`px-4 py-2 rounded-full font-medium transition-colors ${
                  activeGallery === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-blue-600 hover:bg-blue-100'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
          
          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredGallery.map((image) => (
              <div key={image.id} className="relative group overflow-hidden rounded-lg cursor-pointer">
                <img 
                  src={image.src} 
                  alt={image.title} 
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity duration-300 flex items-end">
                  <div className="p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h3 className="font-semibold">{image.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300">
              View Full Gallery
            </button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4 bg-green-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Get Involved in Student Life</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join a club, try out for a team, or develop your leadership skills. There's something for everyone!
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-green-700 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition duration-300">
              View Clubs & Activities
            </button>
            <button className="bg-transparent border-2 border-white hover:bg-white/10 font-bold py-3 px-8 rounded-lg transition duration-300">
              Contact Student Affairs
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Students;