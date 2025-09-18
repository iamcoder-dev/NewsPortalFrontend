import { useState } from 'react';

const AboutUs = () => {
  // Sample data - in a real app, this would come from props or API
  const management = [
    { name: 'Dr. Sarah Johnson', role: 'Principal', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=761&q=80' },
    { name: 'Mr. Robert Chen', role: 'Vice Principal', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80' },
    { name: 'Ms. Elena Rodriguez', role: 'Academic Dean', img: 'https://images.unsplash.com/photo-1551836026-d5c8c5ab235e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80' },
    { name: 'Mr. James Wilson', role: 'Administrative Director', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80' }
  ];

  const facilities = [
    { name: 'Science Labs', icon: '🧪', img: 'https://images.unsplash.com/photo-1581094288338-231b058b38b8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1171&q=80' },
    { name: 'Library', icon: '📚', img: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1153&q=80' },
    { name: 'Sports Facilities', icon: '⚽', img: 'https://images.unsplash.com/photo-1552667466-07770ae110d0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80' },
    { name: 'Computer Lab', icon: '💻', img: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80' },
    { name: 'Art Room', icon: '🎨', img: 'https://images.unsplash.com/photo-1563089145-599997674d42?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80' },
    { name: 'Auditorium', icon: '🎭', img: 'https://images.unsplash.com/photo-1567446537738-74804ee3a9bd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80' }
  ];

  const achievements = [
    { title: 'National Excellence Award', year: '2022', icon: '🏆' },
    { title: 'STEM Program of the Year', year: '2021', icon: '🔬' },
    { title: 'Best Sports Program', year: '2020', icon: '⚽' },
    { title: 'Community Service Award', year: '2019', icon: '🤝' },
    { title: 'Arts Recognition', year: '2018', icon: '🎨' },
    { title: 'Technology Innovation', year: '2017', icon: '💡' }
  ];

  const history = [
    { year: '1998', event: 'School founded with a vision for holistic education' },
    { year: '2003', event: 'First graduating class; 95% college acceptance rate' },
    { year: '2008', event: 'New science wing added with state-of-the-art laboratories' },
    { year: '2013', event: 'Received accreditation from international education board' },
    { year: '2018', event: 'Celebrated 20 years with campus-wide renovations' },
    { year: '2023', event: 'Launched innovative STEM program with industry partnerships' }
  ];

  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="relative py-20 bg-blue-900 text-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Excellence Academy</h1>
          <p className="text-xl max-w-3xl mx-auto">
            For over 25 years, we've been dedicated to providing quality education and shaping future leaders.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-xl shadow-md border-l-4 border-blue-600">
              <div className="text-4xl mb-4 text-blue-600">🎯</div>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">Our Mission</h2>
              <p className="text-gray-700">
                To provide a nurturing and challenging learning environment that empowers students to become 
                lifelong learners and responsible global citizens. We focus on holistic development through 
                academic excellence, character education, and extracurricular opportunities.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md border-l-4 border-green-600">
              <div className="text-4xl mb-4 text-green-600">🔭</div>
              <h2 className="text-2xl font-bold text-blue-900 mb-4">Our Vision</h2>
              <p className="text-gray-700">
                To be a leading educational institution that inspires innovation, fosters creativity, and 
                cultivates leadership qualities in every student, preparing them for success in an ever-changing world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Message from Our Principal</h2>
          
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="md:w-1/3">
              <img 
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=761&q=80" 
                alt="Principal" 
                className="rounded-xl shadow-lg w-full"
              />
            </div>
            
            <div className="md:w-2/3">
              <h3 className="text-2xl font-semibold text-blue-800 mb-2">Dr. Sarah Johnson</h3>
              <p className="text-gray-600 mb-4">Principal, Excellence Academy</p>
              <div className="text-gray-700 space-y-4">
                <p>
                  Welcome to Excellence Academy, where we believe in nurturing the unique potential of every student. 
                  For over two decades, our school has stood as a beacon of academic excellence and character development.
                </p>
                <p>
                  Our dedicated faculty and staff are committed to creating a supportive environment where students 
                  can explore their interests, develop critical thinking skills, and build lasting relationships. 
                  We emphasize not just academic success, but also the development of empathy, resilience, and global awareness.
                </p>
                <p>
                  I invite you to explore our campus and discover how Excellence Academy can be the foundation for 
                  your child's future success.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Our History</h2>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-1/2 top-0 h-full w-1 bg-blue-200 transform -translate-x-1/2"></div>
            
            {/* Timeline items */}
            <div className="space-y-12">
              {history.map((item, index) => (
                <div key={index} className={`flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  <div className="md:w-1/2"></div>
                  <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-blue-600 border-4 border-white transform -translate-x-1/2"></div>
                  <div className={`md:w-1/2 p-4 ${index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                    <div className="bg-white p-6 rounded-xl shadow-md">
                      <h3 className="text-xl font-bold text-blue-800">{item.year}</h3>
                      <p className="text-gray-700">{item.event}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Management Team */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">School Administration</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {management.map((person, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden text-center transition-transform duration-300 hover:scale-105">
                <img src={person.img} alt={person.name} className="w-full h-56 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-blue-800">{person.name}</h3>
                  <p className="text-gray-600">{person.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Our Facilities</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:scale-105">
                <img src={facility.img} alt={facility.name} className="w-full h-48 object-cover" />
                <div className="p-4 flex items-center">
                  <span className="text-2xl mr-3">{facility.icon}</span>
                  <h3 className="text-lg font-semibold text-blue-800">{facility.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Achievements & Awards</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl border-l-4 border-orange-500">
                <div className="text-3xl mb-3">{achievement.icon}</div>
                <h3 className="text-lg font-semibold text-blue-800">{achievement.title}</h3>
                <p className="text-gray-600">{achievement.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Campus Gallery</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <div 
                key={item} 
                className="aspect-square bg-blue-200 rounded-lg overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-105"
                onClick={() => setSelectedImage(`https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80`)}
              >
                <img 
                  src={`https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80`} 
                  alt="School campus" 
                  className="w-full h-full object-cover"
                />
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

      {/* Modal for enlarged image */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="max-w-4xl max-h-full">
            <img src={selectedImage} alt="Enlarged view" className="w-full h-auto" />
          </div>
        </div>
      )}
    </div>
  );
};

export default AboutUs;