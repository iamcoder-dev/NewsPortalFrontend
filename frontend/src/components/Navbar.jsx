// import React, { useState, useEffect } from 'react';

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 10);
//     };
    
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   return (
//     <nav className={`fixed w-full z-50 transition-all duration-300 ${
//       isScrolled 
//         ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' 
//         : 'bg-transparent py-4'
//     }`}>
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center">
//           {/* Logo */}
//           <div className="flex-shrink-0 flex items-center">
//             <a href="#" className="flex items-center space-x-2 group">
//               <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-700 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
//                 <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
//                 </svg>
//               </div>
//               <span className={`font-bold text-xl transition-colors duration-300 ${
//                 isScrolled ? 'text-gray-900' : 'text-white'
//               }`}>Nexus</span>
//             </a>
//           </div>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center space-x-1">
//             <a href="#" className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:bg-gray-100 ${
//               isScrolled ? 'text-gray-700 hover:text-blue-600' : 'text-white/90 hover:text-white hover:bg-white/10'
//             }`}>Home</a>
            
//             <div className="relative group">
//               <button className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center ${
//                 isScrolled 
//                   ? 'text-gray-700 hover:text-blue-600' 
//                   : 'text-white/90 hover:text-white'
//               }`}>
//                 Solutions
//                 <svg className="w-4 h-4 ml-1 transition-transform duration-300 group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                 </svg>
//               </button>
//               <div className="absolute left-0 mt-2 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2">
//                 <div className="bg-white/95 backdrop-blur-md rounded-xl shadow-xl overflow-hidden p-2">
//                   <a href="#" className="block px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors duration-300 hover:text-blue-600">
//                     <div className="font-medium">Web Development</div>
//                     <div className="text-sm text-gray-500">Modern web applications</div>
//                   </a>
//                   <a href="#" className="block px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors duration-300 hover:text-blue-600">
//                     <div className="font-medium">Mobile Apps</div>
//                     <div className="text-sm text-gray-500">iOS and Android development</div>
//                   </a>
//                   <a href="#" className="block px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors duration-300 hover:text-blue-600">
//                     <div className="font-medium">UI/UX Design</div>
//                     <div className="text-sm text-gray-500">User-centered design</div>
//                   </a>
//                   <a href="#" className="block px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors duration-300 hover:text-blue-600">
//                     <div className="font-medium">Digital Marketing</div>
//                     <div className="text-sm text-gray-500">Growth strategies</div>
//                   </a>
//                 </div>
//               </div>
//             </div>
            
//             <a href="#" className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:bg-gray-100 ${
//               isScrolled ? 'text-gray-700 hover:text-blue-600' : 'text-white/90 hover:text-white hover:bg-white/10'
//             }`}>Pricing</a>
//             <a href="#" className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:bg-gray-100 ${
//               isScrolled ? 'text-gray-700 hover:text-blue-600' : 'text-white/90 hover:text-white hover:bg-white/10'
//             }`}>About</a>
//             <a href="#" className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:bg-gray-100 ${
//               isScrolled ? 'text-gray-700 hover:text-blue-600' : 'text-white/90 hover:text-white hover:bg-white/10'
//             }`}>Contact</a>
//           </div>

//           {/* Auth Buttons */}
//           <div className="hidden md:flex items-center space-x-3">
//             <a href="#" className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
//               isScrolled 
//                 ? 'text-gray-700 hover:text-blue-600' 
//                 : 'text-white/90 hover:text-white'
//             }`}>Login</a>
//             <a href="#" className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-medium transition-all duration-300 hover:shadow-lg hover:from-blue-700 hover:to-indigo-800 transform hover:-translate-y-0.5">
//               Get Started
//             </a>
//           </div>

//           {/* Mobile menu button */}
//           <div className="md:hidden flex items-center">
//             <button 
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               className={`p-2 rounded-lg transition-colors duration-300 ${
//                 isScrolled 
//                   ? 'text-gray-700 hover:bg-gray-100' 
//                   : 'text-white/90 hover:bg-white/10'
//               }`}
//             >
//               {isMenuOpen ? (
//                 <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                 </svg>
//               ) : (
//                 <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//                 </svg>
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Mobile menu */}
//         <div className={`md:hidden transition-all duration-500 ease-in-out overflow-hidden ${
//           isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
//         }`}>
//           <div className="px-2 pt-2 pb-4 space-y-1 bg-white/95 backdrop-blur-md rounded-xl mt-4 shadow-lg">
//             <a href="#" className="block px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors duration-300 font-medium">Home</a>
            
//             <div className="px-4 py-3">
//               <div className="font-medium text-gray-700 mb-2">Solutions</div>
//               <div className="pl-4 space-y-2">
//                 <a href="#" className="block py-2 text-gray-600 hover:text-blue-600 transition-colors duration-300">Web Development</a>
//                 <a href="#" className="block py-2 text-gray-600 hover:text-blue-600 transition-colors duration-300">Mobile Apps</a>
//                 <a href="#" className="block py-2 text-gray-600 hover:text-blue-600 transition-colors duration-300">UI/UX Design</a>
//                 <a href="#" className="block py-2 text-gray-600 hover:text-blue-600 transition-colors duration-300">Digital Marketing</a>
//               </div>
//             </div>
            
//             <a href="#" className="block px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors duration-300 font-medium">Pricing</a>
//             <a href="#" className="block px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors duration-300 font-medium">About</a>
//             <a href="#" className="block px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors duration-300 font-medium">Contact</a>
            
//             <div className="pt-4 border-t border-gray-200">
//               <a href="#" className="block px-4 py-3 text-center text-gray-700 font-medium mb-2 hover:bg-gray-100 rounded-lg transition-colors duration-300">Login</a>
//               <a href="#" className="block px-4 py-3 text-center bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-medium rounded-lg transition-colors duration-300">Get Started</a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


import React, { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              {/* Logo */}
              <div className="flex-shrink-0 flex items-center">
                <a href="#" className="flex items-center">
                  <div className="w-9 h-9 rounded-md bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                    </svg>
                  </div>
                  <span className="ml-2 text-xl font-bold text-gray-800">Nexus</span>
                </a>
              </div>
              
              {/* Primary Nav */}
              <div className="hidden md:ml-8 md:flex items-center space-x-1">
                <a href="#" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 transition-all duration-200">Home</a>
                <a href="#" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 transition-all duration-200">Solutions</a>
                <a href="#" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 transition-all duration-200">Pricing</a>
                <a href="#" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 transition-all duration-200">About</a>
                <a href="#" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 transition-all duration-200">Contact</a>
              </div>
            </div>
            
            {/* Secondary Nav */}
            <div className="hidden md:flex items-center space-x-3">
              <a href="#" className="px-4 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200">Login</a>
              <a href="#" className="px-4 py-2 rounded-md text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-md hover:shadow-lg transition-all duration-200">Sign Up</a>
            </div>
            
            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 transition-colors duration-200"
              >
                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                </svg>
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile menu */}
        <div className={`md:hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Home</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Solutions</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Pricing</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">About</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Contact</a>
            <div className="pt-4 pb-3 border-t border-gray-200">
              <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Login</a>
              <a href="#" className="mt-2 block px-3 py-2 rounded-md text-base font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">Sign Up</a>
            </div>
          </div>
        </div>
      </nav>

     </div>
  );
};

export default Navbar;