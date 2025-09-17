import { useState } from 'react';

const Footer = () => {
  const [hoveredLink, setHoveredLink] = useState(null);

  const footerLinks = [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Support', href: '#' },
  ];

  const handleLinkClick = (e, linkName) => {
    e.preventDefault();
    // You can add navigation logic here
    console.log(`Navigate to ${linkName}`);
  };

  return (
    <footer className="bg-gradient-to-r from-slate-900 to-slate-800 text-white mt-16 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Campus Complaint & Request Portal
                </h3>
                <p className="text-slate-400 text-sm">for Poornima University</p>
              </div>
            </div>
            <p className="text-slate-300 mb-6 max-w-md">
              Streamlining campus communication and complaint resolution for students, faculty, and administration.
              Your voice matters in building a better campus experience.
            </p>

            {/* Social Stats */}
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 font-medium">System Online</span>
              </div>
              <div className="text-slate-400">
                <span className="font-medium text-blue-400">24/7</span> Support Available
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <nav className="space-y-2">
              {footerLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={(e) => handleLinkClick(e, link.name)}
                  onMouseEnter={() => setHoveredLink(index)}
                  onMouseLeave={() => setHoveredLink(null)}
                  className={`block text-slate-300 hover:text-blue-400 transition-all duration-200 transform hover:translate-x-1 ${
                    hoveredLink === index ? 'text-blue-400' : ''
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </nav>

            {/* Contact Info */}
            <div className="mt-6">
              <h5 className="text-sm font-medium text-slate-400 mb-2">Need Help?</h5>
              <a
                href="mailto:support@poornima.edu.in"
                className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors duration-200"
              >
                <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 7.89a2 2 0 002.83 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                support@poornima.edu.in
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-slate-700">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-3">
              <p className="text-slate-400 text-sm">
                © {new Date().getFullYear()} Poornima University | OneDesk HelpDesk
              </p>
              <div className="hidden md:block text-slate-600">•</div>
              <p className="text-slate-500 text-xs">
                Built with <span className="text-red-400">❤️</span> using MERN stack
              </p>
            </div>

            {/* Status Indicator */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 px-3 py-1 bg-green-500/10 rounded-full border border-green-500/20">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 text-sm font-medium">All Systems Operational</span>
              </div>
            </div>
          </div>

          {/* Tech Stack Badge */}
          <div className="mt-6 text-center">
            <div className="inline-flex items-center space-x-2 bg-slate-800/50 rounded-lg px-4 py-2 border border-slate-700">
              <span className="text-xs text-slate-400 uppercase tracking-wide">Powered by</span>
              <div className="flex items-center space-x-3">
                <span className="text-blue-400 font-medium">React 18</span>
                <div className="w-1 h-1 bg-slate-500 rounded-full"></div>
                <span className="text-green-400 font-medium">Express</span>
                <div className="w-1 h-1 bg-slate-500 rounded-full"></div>
                <span className="text-cyan-400 font-medium">MongoDB</span>
                <div className="w-1 h-1 bg-slate-500 rounded-full"></div>
                <span className="text-pink-400 font-medium">Tailwind</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle animated background gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"></div>
    </footer>
  );
};

export default Footer;
