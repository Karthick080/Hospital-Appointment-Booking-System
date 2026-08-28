import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMenu, FiX, FiUser, FiBell, FiChevronDown, FiHeart } from 'react-icons/fi';
import { useState, useRef, useEffect } from 'react';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsOpen(false);
    setProfileOpen(false);
  };

  const dashboardLink = user?.role === 'admin' ? '/admin/dashboard'
                      : user?.role === 'doctor' ? '/doctor/dashboard'
                      : '/patient/dashboard';

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Find a Doctor', path: '/doctors' },
    { name: 'Departments', path: '/departments' },
    { name: 'Services', path: '/services' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-sky-500 rounded-lg flex items-center justify-center text-white">
              <FiHeart className="w-6 h-6" />
            </div>
            <span className="font-bold text-2xl text-gray-900 tracking-tight">Medi<span className="text-sky-500">Care</span></span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link, i) => (
              <Link 
                key={i} 
                to={link.path} 
                className={`font-medium transition-colors hover:text-sky-500 ${location.pathname === link.path ? 'text-sky-500' : 'text-gray-600'}`}
              >
                {link.name}
              </Link>
            ))}
            
            {isAuthenticated ? (
              <div className="flex items-center gap-4 ml-4 pl-4 border-l border-gray-200">
                <Link to="/notifications" className="relative p-2 text-gray-500 hover:text-sky-500 transition-colors">
                  <FiBell className="w-6 h-6" />
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white"></span>
                </Link>

                <div className="relative" ref={profileRef}>
                  <button 
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-2 hover:bg-gray-50 p-1.5 rounded-full pr-3 transition-colors border border-transparent hover:border-gray-200"
                  >
                    <div className="w-9 h-9 bg-sky-100 text-sky-600 rounded-full flex items-center justify-center font-bold">
                      {user?.name?.charAt(0) || <FiUser />}
                    </div>
                    <span className="font-medium text-sm text-gray-700 hidden xl:block">{user?.name}</span>
                    <FiChevronDown className={`text-gray-400 transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {profileOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg py-2 border border-gray-100 animate-fade-in">
                      <div className="px-4 py-2 border-b border-gray-50 mb-2">
                        <p className="text-sm font-semibold text-gray-900 truncate">{user?.name}</p>
                        <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
                      </div>
                      <Link to={dashboardLink} onClick={() => setProfileOpen(false)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-sky-50 hover:text-sky-600">Dashboard</Link>
                      <Link to="/profile" onClick={() => setProfileOpen(false)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-sky-50 hover:text-sky-600">My Profile</Link>
                      {user?.role === 'patient' && (
                        <Link to="/patient/appointments" onClick={() => setProfileOpen(false)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-sky-50 hover:text-sky-600">My Appointments</Link>
                      )}
                      <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-rose-600 hover:bg-rose-50">Logout</button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-4 ml-4 pl-4 border-l border-gray-200">
                <Link to="/login" className="text-gray-600 hover:text-sky-500 font-medium">Login</Link>
                <Link to="/register" className="btn-primary py-2 px-5 text-sm shadow-md shadow-sky-500/20">Sign Up</Link>
              </div>
            )}
          </div>

          {/* Mobile toggle */}
          <div className="lg:hidden flex items-center gap-4">
            {isAuthenticated && (
              <Link to="/notifications" className="relative p-2 text-gray-500">
                <FiBell className="w-6 h-6" />
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white"></span>
              </Link>
            )}
            <button className="text-gray-600 p-2" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <FiX size={28} /> : <FiMenu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white animate-fade-in max-h-[80vh] overflow-y-auto">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link, i) => (
              <Link 
                key={i}
                to={link.path} 
                onClick={() => setIsOpen(false)} 
                className={`block px-3 py-3 rounded-xl text-base font-medium ${location.pathname === link.path ? 'bg-sky-50 text-sky-600' : 'text-gray-700 hover:text-sky-500 hover:bg-sky-50'}`}
              >
                {link.name}
              </Link>
            ))}
            
            <div className="border-t border-gray-100 my-4 pt-4">
              {isAuthenticated ? (
                <>
                  <div className="px-3 py-2 mb-2 flex items-center gap-3">
                    <div className="w-10 h-10 bg-sky-100 text-sky-600 rounded-full flex items-center justify-center font-bold">
                      {user?.name?.charAt(0) || <FiUser />}
                    </div>
                    <div>
                      <p className="text-base font-semibold text-gray-900">{user?.name}</p>
                      <p className="text-sm text-gray-500 capitalize">{user?.role}</p>
                    </div>
                  </div>
                  <Link to={dashboardLink} onClick={() => setIsOpen(false)} className="block px-3 py-3 rounded-xl text-base font-medium text-gray-700 hover:text-sky-500 hover:bg-sky-50">Dashboard</Link>
                  <Link to="/profile" onClick={() => setIsOpen(false)} className="block px-3 py-3 rounded-xl text-base font-medium text-gray-700 hover:text-sky-500 hover:bg-sky-50">My Profile</Link>
                  <button onClick={handleLogout} className="block w-full text-left px-3 py-3 rounded-xl text-base font-medium text-rose-600 hover:bg-rose-50 mt-2">Logout</button>
                </>
              ) : (
                <div className="flex flex-col gap-3 px-3">
                  <Link to="/login" onClick={() => setIsOpen(false)} className="btn-secondary text-center w-full py-3">Login</Link>
                  <Link to="/register" onClick={() => setIsOpen(false)} className="btn-primary text-center w-full py-3">Sign Up</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
