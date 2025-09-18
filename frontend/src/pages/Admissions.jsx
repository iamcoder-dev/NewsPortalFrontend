import { useState } from 'react';

const Admissions = () => {
  // State for form inputs
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    class: '',
    message: ''
  });

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, this would send data to a server
    alert('Thank you for your application! We will contact you soon.');
    // Reset form
    setFormData({
      name: '',
      email: '',
      class: '',
      message: ''
    });
  };

  // Sample data - in a real app, this would come from props or API
  const admissionSteps = [
    { step: 1, title: 'Inquiry', description: 'Submit an inquiry form or visit our campus', icon: '📝' },
    { step: 2, title: 'Application', description: 'Complete and submit the application form', icon: '📋' },
    { step: 3, title: 'Assessment', description: 'Student assessment and family interview', icon: '📊' },
    { step: 4, title: 'Acceptance', description: 'Receive admission decision and offer letter', icon: '✅' },
    { step: 5, title: 'Enrollment', description: 'Submit required documents and complete enrollment', icon: '🎓' }
  ];

  const requirements = [
    { title: 'Age Requirements', description: 'Students must meet age criteria for the applied grade level', icon: '🎂' },
    { title: 'Academic Records', description: 'Previous school records and transcripts', icon: '📚' },
    { title: 'Birth Certificate', description: 'Copy of birth certificate or passport', icon: '📄' },
    { title: 'Photo', description: 'Recent passport-sized photographs', icon: '📸' },
    { title: 'Health Records', description: 'Immunization and health examination records', icon: '🏥' },
    { title: 'Recommendation Letters', description: 'For some grade levels (optional)', icon: '✉️' }
  ];

  const feeStructure = [
    { category: 'Registration Fee', amount: '$100', description: 'One-time, non-refundable' },
    { category: 'Tuition (Primary)', amount: '$8,000/yr', description: 'Payable in installments' },
    { category: 'Tuition (Secondary)', amount: '$10,000/yr', description: 'Payable in installments' },
    { category: 'Technology Fee', amount: '$200/yr', description: 'Covers digital resources' },
    { category: 'Activities Fee', amount: '$300/yr', description: 'Sports, arts, and events' },
    { category: 'Materials Fee', amount: '$150/yr', description: 'Books and learning materials' }
  ];

  const scholarships = [
    { title: 'Academic Excellence', description: 'For students with outstanding academic records', icon: '🏆' },
    { title: 'Sports Scholarship', description: 'For students demonstrating exceptional athletic ability', icon: '⚽' },
    { title: 'Arts Scholarship', description: 'For students with talent in visual or performing arts', icon: '🎨' },
    { title: 'Sibling Discount', description: 'Discount for families with multiple children enrolled', icon: '👨‍👩‍👧‍👦' },
    { title: 'Need-Based Aid', description: 'Financial assistance based on family circumstances', icon: '🤝' },
    { title: 'Early Enrollment', description: 'Discount for early application and enrollment', icon: '⏰' }
  ];

  const importantDates = [
    { date: 'Jan 15', title: 'Application Period Begins', description: 'Start accepting applications for next academic year' },
    { date: 'Mar 1', title: 'Priority Deadline', description: 'Priority consideration for early applications' },
    { date: 'Apr 15', title: 'Scholarship Deadline', description: 'Last day to apply for financial aid' },
    { date: 'May 1', title: 'Final Application Deadline', description: 'Last day to submit applications' },
    { date: 'May 15-30', title: 'Assessments & Interviews', description: 'Student assessments and family interviews' },
    { date: 'Jun 15', title: 'Admission Decisions', description: 'Notification of acceptance decisions' },
    { date: 'Jul 1', title: 'Enrollment Deadline', description: 'Deadline for submitting enrollment documents' }
  ];

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="relative py-20 bg-blue-900 text-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Admissions at Excellence Academy</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Begin your journey to excellence. Discover how to join our vibrant learning community.
          </p>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Admission Process</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {admissionSteps.map((step, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md text-center relative">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                  {step.step}
                </div>
                <div className="text-4xl mb-4">{step.icon}</div>
                <h3 className="text-xl font-semibold text-blue-800 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility & Requirements */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Eligibility & Requirements</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {requirements.map((item, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl border-l-4 border-blue-500">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold text-blue-800 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-12 bg-blue-50 p-8 rounded-xl">
            <h3 className="text-2xl font-bold text-blue-800 mb-4">Age Eligibility Guidelines</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-white rounded-lg">
                <div className="text-xl font-bold text-blue-600">Pre-K</div>
                <div className="text-gray-600">3-4 years</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg">
                <div className="text-xl font-bold text-blue-600">Kindergarten</div>
                <div className="text-gray-600">5 years</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg">
                <div className="text-xl font-bold text-blue-600">Elementary</div>
                <div className="text-gray-600">6-10 years</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg">
                <div className="text-xl font-bold text-blue-600">Secondary</div>
                <div className="text-gray-600">11-18 years</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Apply Online */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Apply Online</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Application Form */}
            <div className="bg-white p-8 rounded-xl shadow-md">
              <h3 className="text-2xl font-semibold text-blue-800 mb-6">Application Form</h3>
              
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="block text-gray-700 mb-2" htmlFor="name">
                    Student's Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-gray-700 mb-2" htmlFor="email">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-gray-700 mb-2" htmlFor="class">
                    Grade Applying For
                  </label>
                  <select
                    id="class"
                    name="class"
                    value={formData.class}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">Select Grade</option>
                    <option value="Pre-K">Pre-K</option>
                    <option value="Kindergarten">Kindergarten</option>
                    <option value="Grade 1">Grade 1</option>
                    <option value="Grade 2">Grade 2</option>
                    <option value="Grade 3">Grade 3</option>
                    <option value="Grade 4">Grade 4</option>
                    <option value="Grade 5">Grade 5</option>
                    <option value="Grade 6">Grade 6</option>
                    <option value="Grade 7">Grade 7</option>
                    <option value="Grade 8">Grade 8</option>
                    <option value="Grade 9">Grade 9</option>
                    <option value="Grade 10">Grade 10</option>
                    <option value="Grade 11">Grade 11</option>
                    <option value="Grade 12">Grade 12</option>
                  </select>
                </div>
                
                <div className="mb-6">
                  <label className="block text-gray-700 mb-2" htmlFor="message">
                    Message (Optional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="4"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
                >
                  Submit Application
                </button>
              </form>
            </div>
            
            {/* Download Option */}
            <div className="bg-white p-8 rounded-xl shadow-md">
              <h3 className="text-2xl font-semibold text-blue-800 mb-6">Alternative Application Methods</h3>
              
              <div className="mb-8">
                <div className="text-5xl mb-4">📄</div>
                <h4 className="text-xl font-semibold text-blue-800 mb-2">Download Application Form</h4>
                <p className="text-gray-600 mb-4">
                  Prefer to apply offline? Download our application form, fill it out, and bring it to our admissions office.
                </p>
                <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300 flex items-center">
                  <span>Download PDF Form</span>
                  <span className="ml-2">↓</span>
                </button>
              </div>
              
              <div className="border-t border-gray-200 pt-8">
                <h4 className="text-xl font-semibold text-blue-800 mb-4">Visit Our Campus</h4>
                <p className="text-gray-600 mb-4">
                  Schedule a tour to see our facilities and meet our staff. We'd love to show you around!
                </p>
                <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg transition duration-300">
                  Schedule a Visit
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Fee Structure</h2>
          
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-gray-200">
              {feeStructure.slice(0, 3).map((fee, index) => (
                <div key={index} className="p-6 text-center">
                  <h3 className="text-lg font-semibold text-blue-800">{fee.category}</h3>
                  <div className="text-2xl font-bold text-blue-600 my-3">{fee.amount}</div>
                  <p className="text-gray-600">{fee.description}</p>
                </div>
              ))}
            </div>
            
            <div className="bg-gray-50 p-6">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-2 text-blue-800">Fee Category</th>
                    <th className="text-right py-2 text-blue-800">Amount</th>
                    <th className="text-left py-2 text-blue-800 hidden md:table-cell">Description</th>
                  </tr>
                </thead>
                <tbody>
                  {feeStructure.map((fee, index) => (
                    <tr key={index} className="border-b border-gray-100">
                      <td className="py-3">{fee.category}</td>
                      <td className="py-3 text-right font-semibold text-blue-600">{fee.amount}</td>
                      <td className="py-3 text-gray-600 hidden md:table-cell">{fee.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-gray-600">
              * Fees are subject to change. Payment plans and installment options are available.
            </p>
          </div>
        </div>
      </section>

      {/* Scholarships / Financial Aid */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Scholarships & Financial Aid</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {scholarships.map((scholarship, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md border-t-4 border-orange-500">
                <div className="text-4xl mb-4">{scholarship.icon}</div>
                <h3 className="text-xl font-semibold text-blue-800 mb-2">{scholarship.title}</h3>
                <p className="text-gray-600 mb-4">{scholarship.description}</p>
                <button className="text-blue-600 font-medium hover:text-blue-800 transition duration-300">
                  Learn more →
                </button>
              </div>
            ))}
          </div>
          
          <div className="mt-12 bg-blue-100 p-8 rounded-xl text-center">
            <h3 className="text-2xl font-bold text-blue-800 mb-4">Need-Based Financial Assistance</h3>
            <p className="text-gray-700 mb-6 max-w-3xl mx-auto">
              We believe financial circumstances should not be a barrier to quality education. 
              Our need-based financial aid program provides support to qualified families.
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300">
              Apply for Financial Aid
            </button>
          </div>
        </div>
      </section>

      {/* Important Dates / Deadlines */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Important Dates & Deadlines</h2>
          
          <div className="bg-gray-50 rounded-xl overflow-hidden shadow-md">
            {importantDates.map((date, index) => (
              <div key={index} className={`p-6 flex items-start ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                <div className="bg-blue-100 text-blue-800 font-bold py-2 px-4 rounded-lg mr-4 min-w-[80px] text-center">
                  {date.date}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-blue-800">{date.title}</h3>
                  <p className="text-gray-600">{date.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Begin Your Admission Journey Today</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Have questions about our admission process? Our team is here to help.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-blue-700 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition duration-300">
              Contact Admissions
            </button>
            <button className="bg-transparent border-2 border-white hover:bg-white/10 font-bold py-3 px-8 rounded-lg transition duration-300">
              Schedule a Tour
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Admissions;