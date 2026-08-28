import { Link } from 'react-router-dom';
import { FiPhone, FiMail, FiMapPin, FiHeart, FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 border-t-4 border-sky-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand & About */}
          <div>
            <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-white mb-6">
              <div className="w-10 h-10 bg-sky-500 rounded-lg flex items-center justify-center text-white">
                <FiHeart className="w-6 h-6" />
              </div>
              MediCare<span className="text-sky-500">.</span>
            </Link>
            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
              Providing world-class healthcare services with advanced medical technology and highly experienced doctors to ensure your well-being.
            </p>
            <div className="flex gap-4">
              {[FiFacebook, FiTwitter, FiInstagram, FiLinkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-sky-500 hover:text-white transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Find a Doctor', 'Departments', 'Services', 'Contact Us'].map((link, i) => (
                <li key={i}>
                  <Link to={`/${link.toLowerCase().replace(/ /g, '-')}`} className="text-gray-400 hover:text-sky-400 transition-colors text-sm">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Departments</h3>
            <ul className="space-y-3">
              {['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Dermatology', 'General Medicine'].map((dept, i) => (
                <li key={i}>
                  <Link to={`/doctors?department=${dept}`} className="text-gray-400 hover:text-sky-400 transition-colors text-sm">
                    {dept}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <FiMapPin className="text-sky-500 mt-1 shrink-0" />
                <span className="text-gray-400">404 Nethajinagar, Dindigul</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <FiPhone className="text-sky-500 shrink-0" />
                <span className="text-gray-400">+1 800 123 4567</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <FiMail className="text-sky-500 shrink-0" />
                <span className="text-gray-400">info@medicare.com</span>
              </li>
            </ul>
            <div className="mt-6 p-4 bg-gray-800 rounded-xl">
              <p className="text-xs text-gray-400 mb-1">Emergency 24/7</p>
              <p className="text-lg font-bold text-white">108-MEDICARE</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} MediCare Hospital. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
