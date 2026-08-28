import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiHome, FiCalendar, FiUsers, FiClock, FiUser, FiSettings, FiFileText, FiActivity, FiLayers } from 'react-icons/fi';

export default function Sidebar() {
  const { user } = useAuth();
  const location = useLocation();

  const adminLinks = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: <FiHome /> },
    { name: 'Doctors', path: '/admin/doctors', icon: <FiUser /> },
    { name: 'Patients', path: '/admin/patients', icon: <FiUsers /> },
    { name: 'Appointments', path: '/admin/appointments', icon: <FiCalendar /> },
    { name: 'Departments', path: '/admin/departments', icon: <FiLayers /> },
  ];

  const doctorLinks = [
    { name: 'Dashboard', path: '/doctor/dashboard', icon: <FiHome /> },
    { name: 'Appointments', path: '/doctor/appointments', icon: <FiCalendar /> },
    { name: 'Schedule', path: '/doctor/schedule', icon: <FiClock /> },
    { name: 'Patients', path: '/doctor/patients', icon: <FiUsers /> },
    { name: 'Profile', path: '/profile', icon: <FiSettings /> },
  ];

  const patientLinks = [
    { name: 'Dashboard', path: '/patient/dashboard', icon: <FiHome /> },
    { name: 'My Appointments', path: '/patient/appointments', icon: <FiCalendar /> },
    { name: 'Medical Records', path: '/patient/records', icon: <FiActivity /> },
    { name: 'Prescriptions', path: '/patient/prescriptions', icon: <FiFileText /> },
    { name: 'My Profile', path: '/profile', icon: <FiSettings /> },
  ];

  let links = [];
  if (user?.role === 'admin') links = adminLinks;
  if (user?.role === 'doctor') links = doctorLinks;
  if (user?.role === 'patient') links = patientLinks;

  return (
    <aside className="w-64 bg-white border-r border-gray-100 min-h-[calc(100vh-80px)] p-4 flex flex-col gap-2">
      <div className="mb-4 px-4 pt-2">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Main Menu</p>
      </div>
      {links.map((link) => {
        const isActive = location.pathname === link.path || location.pathname.startsWith(link.path + '/');
        return (
          <Link
            key={link.path}
            to={link.path}
            className={`sidebar-link ${isActive ? 'active' : ''}`}
          >
            <span className="text-xl opacity-80">{link.icon}</span>
            <span className="font-medium">{link.name}</span>
          </Link>
        );
      })}
    </aside>
  );
}
