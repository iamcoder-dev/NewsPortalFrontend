import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Extree Academy</h3>
            <p className="text-blue-100">
              Providing quality education and shaping future leaders since 1998.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-blue-100 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-blue-100 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/academics" className="text-blue-100 hover:text-white transition-colors">Academics</Link></li>
              <li><Link to="/admission" className="text-blue-100 hover:text-white transition-colors">Admission</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><Link to="/news" className="text-blue-100 hover:text-white transition-colors">News & Notices</Link></li>
              <li><Link to="/events" className="text-blue-100 hover:text-white transition-colors">Events</Link></li>
              <li><Link to="/parents" className="text-blue-100 hover:text-white transition-colors">Parent Resources</Link></li>
              <li><Link to="/contact" className="text-blue-100 hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <address className="not-italic text-blue-100">
              <p>123 Education Street</p>
              <p>Learning City, LC 12345</p>
              <p className="mt-2">Phone: (555) 123-4567</p>
              <p>Email: info@excellenceacademy.edu</p>
            </address>
          </div>
        </div>
        
        <div className="border-t border-blue-700 mt-8 pt-8 text-center text-blue-200">
          <p>&copy; {new Date().getFullYear()} Extree Academy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;