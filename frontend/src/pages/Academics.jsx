import { useState } from 'react';

const Academics = () => {
  // State for curriculum tabs
  const [activeCurriculum, setActiveCurriculum] = useState('primary');
  
  // Sample data - in a real app, this would come from props or API
  const curriculumData = {
    primary: {
      title: 'Primary Education',
      description: 'Our primary curriculum focuses on foundational skills in literacy, numeracy, and holistic development.',
      features: ['Interactive learning approach', 'Focus on reading and mathematics', 'Creative arts integration', 'Social and emotional development']
    },
    secondary: {
      title: 'Secondary Education',
      description: 'Our secondary program builds critical thinking and subject mastery across core disciplines.',
      features: ['Comprehensive subject coverage', 'Project-based learning', 'Career exploration', 'Technology integration']
    },
    higher: {
      title: 'Higher Secondary',
      description: 'Our higher secondary program offers specialized streams to prepare students for university and beyond.',
      features: ['Science, Commerce, and Arts streams', 'University preparation', 'Research opportunities', 'Career counseling']
    }
  };

  const subjects = [
    { name: 'Mathematics', icon: '➗', description: 'Developing numerical and problem-solving skills' },
    { name: 'Science', icon: '🔬', description: 'Exploring the natural world through experimentation' },
    { name: 'Languages', icon: '📚', description: 'Mastering communication in multiple languages' },
    { name: 'Social Studies', icon: '🌍', description: 'Understanding societies, cultures, and history' },
    { name: 'Arts', icon: '🎨', description: 'Encouraging creative expression through various media' },
    { name: 'Physical Education', icon: '⚽', description: 'Promoting health, fitness, and teamwork' },
    { name: 'Technology', icon: '💻', description: 'Building digital literacy and computational thinking' },
    { name: 'Music', icon: '🎵', description: 'Developing musical appreciation and performance skills' }
  ];

  const examSchedule = [
    { date: 'Oct 15-18', title: 'Mid-Term Examinations', description: 'All subjects' },
    { date: 'Nov 12', title: 'Science Project Submission', description: 'Grades 9-12' },
    { date: 'Dec 5-8', title: 'Annual Sports Week', description: 'No regular classes' },
    { date: 'Jan 15-25', title: 'Final Examinations', description: 'All grades' }
  ];

  const achievements = [
    { title: 'National Math Olympiad', result: '3 Gold Medals', year: '2023' },
    { title: 'Science Fair', result: '1st Place Regional', year: '2023' },
    { title: 'Board Exam Results', result: '98% Pass Rate', year: '2023' },
    { title: 'Debate Championship', result: 'National Finalists', year: '2022' }
  ];

  const onlinePrograms = [
    { title: 'Digital Learning Portal', description: 'Access lessons, assignments, and resources online', icon: '🌐' },
    { title: 'Virtual Labs', description: 'Interactive science experiments online', icon: '🧪' },
    { title: 'E-Library', description: 'Thousands of digital books and resources', icon: '📖' },
    { title: 'Video Lessons', description: 'Recorded classes for review and catch-up', icon: '🎥' }
  ];

  const specialPrograms = [
    { title: 'STEM Program', description: 'Advanced science, technology, engineering, and mathematics', icon: '🔭' },
    { title: 'Performing Arts', description: 'Theater, music, and dance performances', icon: '🎭' },
    { title: 'Language Immersion', description: 'Intensive language learning programs', icon: '🗣️' },
    { title: 'Sports Academy', description: 'Elite training in various sports disciplines', icon: '🏅' }
  ];

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="relative py-20 bg-blue-900 text-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Academics at Excellence Academy</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Providing a rigorous and engaging curriculum that prepares students for future success
          </p>
        </div>
      </section>

      {/* Curriculum Overview */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Curriculum Overview</h2>
          
          {/* Curriculum Tabs */}
          <div className="flex flex-wrap justify-center mb-8">
            {Object.keys(curriculumData).map((level) => (
              <button
                key={level}
                onClick={() => setActiveCurriculum(level)}
                className={`mx-2 my-1 px-6 py-3 rounded-lg font-semibold transition-colors ${
                  activeCurriculum === level
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-blue-600 hover:bg-blue-100'
                }`}
              >
                {curriculumData[level].title}
              </button>
            ))}
          </div>
          
          {/* Curriculum Content */}
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h3 className="text-2xl font-bold text-blue-800 mb-4">
              {curriculumData[activeCurriculum].title}
            </h3>
            <p className="text-gray-700 mb-6">
              {curriculumData[activeCurriculum].description}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {curriculumData[activeCurriculum].features.map((feature, index) => (
                <div key={index} className="flex items-start">
                  <span className="text-green-500 mr-2 text-xl">✓</span>
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Subjects / Departments */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Academic Departments</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {subjects.map((subject, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl text-center transition-transform duration-300 hover:scale-105">
                <div className="text-4xl mb-4">{subject.icon}</div>
                <h3 className="text-xl font-semibold text-blue-800 mb-2">{subject.name}</h3>
                <p className="text-gray-600 text-sm">{subject.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Exam Schedule */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Academic Calendar</h2>
          
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-200">
              {examSchedule.map((exam, index) => (
                <div key={index} className="p-6">
                  <div className="text-orange-500 font-bold text-lg mb-2">{exam.date}</div>
                  <h3 className="text-xl font-semibold text-blue-800 mb-2">{exam.title}</h3>
                  <p className="text-gray-600">{exam.description}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="text-center mt-8">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300">
              Download Full Calendar
            </button>
          </div>
        </div>
      </section>

      {/* Results & Achievements */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Student Achievements</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl text-center border-l-4 border-blue-500">
                <h3 className="text-lg font-semibold text-blue-800 mb-2">{achievement.title}</h3>
                <div className="text-2xl font-bold text-blue-600 mb-2">{achievement.result}</div>
                <div className="text-gray-500">{achievement.year}</div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 bg-green-50 p-8 rounded-xl border-l-4 border-green-500">
            <h3 className="text-2xl font-bold text-green-800 mb-4 text-center">Overall Academic Performance</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-green-600">98%</div>
                <div className="text-gray-600">Pass Rate</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600">85%</div>
                <div className="text-gray-600">First Class</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600">45%</div>
                <div className="text-gray-600">Distinctions</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600">100%</div>
                <div className="text-gray-600">University Acceptance</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E-Learning / Online Classes */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Digital Learning Resources</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {onlinePrograms.map((program, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md text-center transition-transform duration-300 hover:scale-105">
                <div className="text-4xl mb-4">{program.icon}</div>
                <h3 className="text-xl font-semibold text-blue-800 mb-2">{program.title}</h3>
                <p className="text-gray-600 mb-4">{program.description}</p>
                <button className="text-blue-600 font-medium hover:text-blue-800 transition duration-300">
                  Access Resource →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Programs */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Special Academic Programs</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {specialPrograms.map((program, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-900 to-blue-700 p-8 rounded-xl text-white">
                <div className="text-4xl mb-4">{program.icon}</div>
                <h3 className="text-2xl font-semibold mb-2">{program.title}</h3>
                <p className="mb-4 opacity-90">{program.description}</p>
                <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-6 rounded-lg transition duration-300">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Want to Learn More About Our Academics?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Download our detailed academic prospectus or schedule a meeting with our academic advisors.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-blue-700 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition duration-300">
              Download Prospectus
            </button>
            <button className="bg-transparent border-2 border-white hover:bg-white/10 font-bold py-3 px-8 rounded-lg transition duration-300">
              Contact Academic Office
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Academics;