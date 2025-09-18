import { useState } from 'react';

const Teachers = () => {
  // State for department filter
  const [activeDepartment, setActiveDepartment] = useState('all');
  
  // Sample data - in a real app, this would come from props or API
  const teachers = [
    { 
      name: 'Dr. Sarah Johnson', 
      subject: 'Physics', 
      department: 'science',
      img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=761&q=80',
      bio: 'PhD in Physics with 15 years of teaching experience. Passionate about making science accessible to all students.',
      achievements: ['National Science Teacher Award 2021', 'Published 3 research papers']
    },
    { 
      name: 'Mr. Robert Chen', 
      subject: 'Mathematics', 
      department: 'math',
      img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
      bio: 'Specializes in calculus and statistics. Believes every student can excel in math with the right approach.',
      achievements: ['Math Olympiad Coach', 'Developed innovative curriculum']
    },
    { 
      name: 'Ms. Elena Rodriguez', 
      subject: 'Spanish Literature', 
      department: 'languages',
      img: 'https://images.unsplash.com/photo-1551836026-d5c8c5ab235e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
      bio: 'Native Spanish speaker with a passion for literature. Leads the annual cultural exchange program.',
      achievements: ['Bilingual Education Certification', 'Published poetry collection']
    },
    { 
      name: 'Mr. James Wilson', 
      subject: 'History', 
      department: 'humanities',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
      bio: 'Makes history come alive through interactive lessons and primary source analysis.',
      achievements: ['Historical Society Award', 'Documentary consultant']
    },
    { 
      name: 'Ms. Priya Sharma', 
      subject: 'Chemistry', 
      department: 'science',
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=688&q=80',
      bio: 'Focuses on hands-on experiments and real-world applications of chemistry principles.',
      achievements: ['Science Fair Coordinator', 'Industry research experience']
    },
    { 
      name: 'Mr. David Kim', 
      subject: 'Physical Education', 
      department: 'sports',
      img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
      bio: 'Former professional athlete who emphasizes fitness, teamwork, and sportsmanship.',
      achievements: ['State Championship Coach', 'Sports Medicine Certification']
    },
    { 
      name: 'Ms. Olivia Parker', 
      subject: 'Visual Arts', 
      department: 'arts',
      img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=688&q=80',
      bio: 'Multimedia artist who encourages creative expression across various mediums.',
      achievements: ['Gallery exhibitions', 'Public art installations']
    },
    { 
      name: 'Mr. Thomas Wright', 
      subject: 'Computer Science', 
      department: 'technology',
      img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
      bio: 'Tech industry veteran teaching coding, robotics, and digital citizenship.',
      achievements: ['App development patents', 'STEM education advocate']
    }
  ];

  const departments = [
    { id: 'all', name: 'All Departments', icon: '👥' },
    { id: 'science', name: 'Science', icon: '🔬' },
    { id: 'math', name: 'Mathematics', icon: '📊' },
    { id: 'languages', name: 'Languages', icon: '🗣️' },
    { id: 'humanities', name: 'Humanities', icon: '📜' },
    { id: 'arts', name: 'Arts', icon: '🎨' },
    { id: 'sports', name: 'Physical Education', icon: '⚽' },
    { id: 'technology', name: 'Technology', icon: '💻' }
  ];

  const staffAchievements = [
    { teacher: 'Dr. Sarah Johnson', achievement: 'National STEM Educator Award 2023', icon: '🏆' },
    { teacher: 'Mr. Robert Chen', achievement: 'Published "Mathematics for Modern Learners"', icon: '📚' },
    { teacher: 'Ms. Elena Rodriguez', achievement: 'Cultural Exchange Program Excellence', icon: '🌎' },
    { teacher: 'Ms. Priya Sharma', achievement: 'Innovative Lab Safety Protocol', icon: '🧪' },
    { teacher: 'Mr. Thomas Wright', achievement: 'Student App Development Competition Winners', icon: '📱' },
    { teacher: 'All Faculty', achievement: 'School recognized as "Blue Ribbon School of Excellence"', icon: '🎖️' }
  ];

  const jobOpportunities = [
    { position: 'High School Mathematics Teacher', department: 'Mathematics', type: 'Full-time' },
    { position: 'Elementary Science Teacher', department: 'Science', type: 'Full-time' },
    { position: 'School Counselor', department: 'Student Services', type: 'Full-time' },
    { position: 'Substitute Teachers', department: 'All Departments', type: 'Part-time' },
    { position: 'Music Instructor', department: 'Arts', type: 'Part-time' }
  ];

  // Filter teachers by department
  const filteredTeachers = activeDepartment === 'all' 
    ? teachers 
    : teachers.filter(teacher => teacher.department === activeDepartment);

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="relative py-20 bg-blue-900 text-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Dedicated Teachers</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Meet the passionate educators who inspire excellence every day at our school.
          </p>
        </div>
      </section>

      {/* Teacher Directory */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Teacher Directory</h2>
          
          {/* Department Filter */}
          <div className="flex flex-wrap justify-center mb-12 gap-2">
            {departments.map(dept => (
              <button
                key={dept.id}
                onClick={() => setActiveDepartment(dept.id)}
                className={`flex items-center px-4 py-2 rounded-full font-medium transition-colors ${
                  activeDepartment === dept.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-blue-600 hover:bg-blue-100'
                }`}
              >
                <span className="mr-2">{dept.icon}</span>
                {dept.name}
              </button>
            ))}
          </div>
          
          {/* Teachers Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredTeachers.map((teacher, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:scale-105">
                <img src={teacher.img} alt={teacher.name} className="w-full h-56 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-blue-800">{teacher.name}</h3>
                  <p className="text-blue-600 font-medium">{teacher.subject}</p>
                  <p className="text-gray-600 mt-3 text-sm line-clamp-3">{teacher.bio}</p>
                  
                  <div className="mt-4">
                    <details className="group">
                      <summary className="flex items-center cursor-pointer text-blue-600 font-medium text-sm">
                        View Achievements
                        <svg className="w-4 h-4 ml-1 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                      </summary>
                      <div className="mt-2 text-sm text-gray-600">
                        <ul className="list-disc list-inside space-y-1">
                          {teacher.achievements.map((achievement, i) => (
                            <li key={i}>{achievement}</li>
                          ))}
                        </ul>
                      </div>
                    </details>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Academic Departments</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {departments.filter(dept => dept.id !== 'all').map((dept, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl text-center border-l-4 border-blue-500 transition-transform duration-300 hover:scale-105">
                <div className="text-4xl mb-4">{dept.icon}</div>
                <h3 className="text-xl font-semibold text-blue-800">{dept.name}</h3>
                <p className="text-gray-600 mt-2">
                  {teachers.filter(teacher => teacher.department === dept.id).length} teachers
                </p>
                <button 
                  onClick={() => setActiveDepartment(dept.id)}
                  className="mt-4 text-blue-600 font-medium hover:text-blue-800 transition duration-300"
                >
                  View Teachers →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Staff Achievements */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Staff Achievements</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {staffAchievements.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md border-t-4 border-orange-500">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-semibold text-blue-800">{item.achievement}</h3>
                <p className="text-gray-600 mt-2">{item.teacher}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-12 bg-blue-50 p-8 rounded-xl text-center">
            <h3 className="text-2xl font-bold text-blue-800 mb-4">Professional Development</h3>
            <p className="text-gray-700 mb-6 max-w-3xl mx-auto">
              Our teachers participate in ongoing professional development to stay current with educational best practices 
              and innovative teaching methodologies. We invest in our educators to ensure they can provide the highest 
              quality instruction to our students.
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300">
              Learn About Our PD Programs
            </button>
          </div>
        </div>
      </section>

      {/* Career Opportunities */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Join Our Team</h2>
          
          <div className="bg-gray-50 rounded-xl overflow-hidden shadow-md">
            <div className="grid grid-cols-1 md:grid-cols-3 bg-blue-800 text-white">
              <div className="p-4 font-semibold">Position</div>
              <div className="p-4 font-semibold">Department</div>
              <div className="p-4 font-semibold">Type</div>
            </div>
            
            {jobOpportunities.map((job, index) => (
              <div key={index} className={`grid grid-cols-1 md:grid-cols-3 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-100'} transition-colors duration-300 hover:bg-blue-50`}>
                <div className="p-4 font-medium text-blue-800">{job.position}</div>
                <div className="p-4 text-gray-600">{job.department}</div>
                <div className="p-4">
                  <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                    {job.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 bg-green-50 p-8 rounded-xl">
            <h3 className="text-2xl font-bold text-green-800 mb-4">How to Apply</h3>
            <p className="text-gray-700 mb-6">
              Interested candidates should submit a resume, cover letter, and teaching philosophy to 
              careers@excellenceacademy.edu. Please indicate the position you are applying for in the subject line.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-semibold text-green-700 mb-2">Benefits Include:</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Competitive salary scale</li>
                  <li>Comprehensive health insurance</li>
                  <li>Professional development funding</li>
                  <li>Retirement plan with matching</li>
                  <li>Tuition discount for dependents</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-green-700 mb-2">Application Process:</h4>
                <ol className="list-decimal list-inside text-gray-700 space-y-1">
                  <li>Submit application materials</li>
                  <li>Phone screening interview</li>
                  <li>Demo lesson and campus tour</li>
                  <li>Final interview with department</li>
                  <li>Offer extended to successful candidate</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Interested in Teaching at Our School?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join our community of dedicated educators making a difference in students' lives every day.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-blue-700 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition duration-300">
              View Open Positions
            </button>
            <button className="bg-transparent border-2 border-white hover:bg-white/10 font-bold py-3 px-8 rounded-lg transition duration-300">
              Contact HR
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Teachers;