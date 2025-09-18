import { useState } from 'react';

const NewsAndNotices = () => {
  // State for active category
  const [activeCategory, setActiveCategory] = useState('all');
  
  // Sample data - in a real app, this would come from props or API
  const announcements = [
    { 
      id: 1,
      date: 'Oct 10, 2023',
      title: 'Parent-Teacher Meeting Schedule', 
      description: 'Schedule for the upcoming parent-teacher meetings has been released. Please check the dates for your child\'s class.',
      category: 'general',
      important: false,
      download: true
    },
    { 
      id: 2,
      date: 'Oct 8, 2023',
      title: 'School Photography Day', 
      description: 'Annual school photography day will be held on October 25th. All students must come in proper school uniform.',
      category: 'event',
      important: false,
      download: false
    },
    { 
      id: 3,
      date: 'Oct 5, 2023',
      title: 'Library Week Celebration', 
      description: 'Next week we will be celebrating Library Week with various activities and reading challenges for all grades.',
      category: 'academic',
      important: false,
      download: true
    },
    { 
      id: 4,
      date: 'Oct 3, 2023',
      title: 'After-School Program Registration', 
      description: 'Registration for the second semester after-school programs is now open. Limited spots available.',
      category: 'activity',
      important: true,
      download: true
    },
    { 
      id: 5,
      date: 'Oct 1, 2023',
      title: 'Science Fair Guidelines', 
      description: 'Guidelines and submission details for the upcoming Annual Science Fair have been published.',
      category: 'academic',
      important: false,
      download: true
    },
    { 
      id: 6,
      date: 'Sept 28, 2023',
      title: 'School Bus Route Changes', 
      description: 'Please note changes to bus routes effective from next Monday. Updated schedules available for download.',
      category: 'transport',
      important: true,
      download: true
    }
  ];

  const examSchedules = [
    {
      id: 1,
      exam: 'Mid-Term Examinations',
      startDate: 'Oct 15, 2023',
      endDate: 'Oct 20, 2023',
      classes: 'All Grades',
      status: 'upcoming'
    },
    {
      id: 2,
      exam: 'Science Practical',
      startDate: 'Oct 22, 2023',
      endDate: 'Oct 24, 2023',
      classes: 'Grades 9-12',
      status: 'upcoming'
    },
    {
      id: 3,
      exam: 'Mathematics Olympiad',
      startDate: 'Nov 5, 2023',
      endDate: 'Nov 5, 2023',
      classes: 'Grades 6-12',
      status: 'upcoming'
    },
    {
      id: 4,
      exam: 'Unit Test 2',
      startDate: 'Sept 10, 2023',
      endDate: 'Sept 12, 2023',
      classes: 'All Grades',
      status: 'completed'
    }
  ];

  const holidays = [
    {
      id: 1,
      date: 'Oct 31, 2023',
      title: 'Diwali Break',
      duration: '3 days',
      description: 'School will remain closed for Diwali celebrations.'
    },
    {
      id: 2,
      date: 'Nov 25, 2023',
      title: 'Thanksgiving Holiday',
      duration: '2 days',
      description: 'School will remain closed for Thanksgiving.'
    },
    {
      id: 3,
      date: 'Dec 23, 2023',
      title: 'Winter Break',
      duration: '2 weeks',
      description: 'School will remain closed for winter holidays.'
    },
    {
      id: 4,
      date: 'Jan 1, 2024',
      title: 'New Year\'s Day',
      duration: '1 day',
      description: 'School will remain closed for New Year\'s Day.'
    }
  ];

  const importantUpdates = [
    {
      id: 1,
      date: 'Oct 12, 2023',
      title: 'Urgent: School Closure Tomorrow',
      description: 'Due to unforeseen circumstances, school will remain closed tomorrow. All classes will resume as normal on Monday.',
      urgent: true
    },
    {
      id: 2,
      date: 'Oct 9, 2023',
      title: 'COVID-19 Safety Protocol Update',
      description: 'Please review the updated safety protocols effective immediately. Mask wearing is now optional but recommended.',
      urgent: false
    },
    {
      id: 3,
      date: 'Oct 5, 2023',
      title: 'Early Dismissal on Friday',
      description: 'School will dismiss at 12:00 PM this Friday due to staff development workshops.',
      urgent: true
    }
  ];

  // Filter announcements based on active category
  const filteredAnnouncements = activeCategory === 'all' 
    ? announcements 
    : announcements.filter(item => item.category === activeCategory);

  // Get unique categories for filter buttons
  const categories = ['all', ...new Set(announcements.map(item => item.category))];

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="relative py-20 bg-blue-900 text-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">News & Notices</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Stay updated with the latest announcements, events, and important information from our school.
          </p>
        </div>
      </section>

      {/* Important Updates */}
      <section className="py-12 px-4 bg-orange-50 border-b border-orange-200">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-orange-800 mb-8">Important Updates</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {importantUpdates.map((update) => (
              <div 
                key={update.id} 
                className={`bg-white p-6 rounded-xl shadow-md border-l-4 ${
                  update.urgent ? 'border-red-500' : 'border-orange-500'
                } transition-transform duration-300 hover:scale-105`}
              >
                {update.urgent && (
                  <div className="bg-red-100 text-red-800 text-xs font-bold px-3 py-1 rounded-full inline-block mb-3">
                    Urgent
                  </div>
                )}
                <div className="text-sm text-gray-500 mb-2">{update.date}</div>
                <h3 className="text-lg font-semibold text-blue-800 mb-2">{update.title}</h3>
                <p className="text-gray-600">{update.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Announcements & Circulars */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-8">Announcements & Circulars</h2>
          
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center mb-8 gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full font-medium capitalize transition-colors ${
                  activeCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-blue-600 hover:bg-blue-100'
                }`}
              >
                {category === 'all' ? 'All Notices' : category}
              </button>
            ))}
          </div>
          
          <div className="grid grid-cols-1 gap-6">
            {filteredAnnouncements.map((item) => (
              <div 
                key={item.id} 
                className={`bg-white p-6 rounded-xl shadow-md transition-transform duration-300 hover:scale-[1.02] ${
                  item.important ? 'border-l-4 border-orange-500' : ''
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <div className="text-sm text-gray-500">{item.date}</div>
                      {item.important && (
                        <span className="ml-3 bg-orange-100 text-orange-800 text-xs font-bold px-2 py-1 rounded-full">
                          Important
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-semibold text-blue-800 mb-2">{item.title}</h3>
                    <p className="text-gray-600 mb-4">{item.description}</p>
                  </div>
                  <div className="flex md:flex-col gap-2 mt-4 md:mt-0">
                    {item.download && (
                      <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300 text-sm flex items-center whitespace-nowrap">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                        </svg>
                        Download
                      </button>
                    )}
                    <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg transition duration-300 text-sm">
                      Read More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Exam Schedules */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Exam Schedules</h2>
          
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-5 bg-blue-800 text-white font-semibold">
              <div className="p-4">Exam</div>
              <div className="p-4">Start Date</div>
              <div className="p-4">End Date</div>
              <div className="p-4">Classes</div>
              <div className="p-4">Status</div>
            </div>
            
            {examSchedules.map((exam) => (
              <div 
                key={exam.id} 
                className={`grid grid-cols-1 md:grid-cols-5 border-b border-gray-100 last:border-b-0 ${
                  exam.status === 'upcoming' ? 'bg-blue-50' : ''
                } transition-colors duration-300 hover:bg-blue-50`}
              >
                <div className="p-4 font-medium text-blue-800">{exam.exam}</div>
                <div className="p-4 text-gray-600">{exam.startDate}</div>
                <div className="p-4 text-gray-600">{exam.endDate}</div>
                <div className="p-4 text-gray-600">{exam.classes}</div>
                <div className="p-4">
                  <span className={`inline-block text-xs px-2 py-1 rounded-full ${
                    exam.status === 'upcoming' 
                      ? 'bg-blue-100 text-blue-800' 
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {exam.status === 'upcoming' ? 'Upcoming' : 'Completed'}
                  </span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300">
              Download Full Schedule
            </button>
          </div>
        </div>
      </section>

      {/* Holiday Notices */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Holiday Notices</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {holidays.map((holiday) => (
              <div key={holiday.id} className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-500 transition-transform duration-300 hover:scale-105">
                <div className="text-sm text-gray-500 mb-2">{holiday.date}</div>
                <h3 className="text-lg font-semibold text-blue-800 mb-2">{holiday.title}</h3>
                <div className="bg-green-50 text-green-800 text-sm font-medium px-3 py-1 rounded-full inline-block mb-3">
                  {holiday.duration}
                </div>
                <p className="text-gray-600">{holiday.description}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-12 bg-blue-50 p-8 rounded-xl text-center">
            <h3 className="text-2xl font-bold text-blue-800 mb-4">Download Academic Calendar</h3>
            <p className="text-gray-700 mb-6 max-w-3xl mx-auto">
              Access the complete academic calendar with all holidays, breaks, and important dates for the entire school year.
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300 inline-flex items-center mx-auto">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
              </svg>
              Download Calendar
            </button>
          </div>
        </div>
      </section>

      {/* Subscription CTA */}
      <section className="py-16 px-4 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Stay Informed</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter to receive important updates and notices directly to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-grow px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg transition duration-300 whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NewsAndNotices;