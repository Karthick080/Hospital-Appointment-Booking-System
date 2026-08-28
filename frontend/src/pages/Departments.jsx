import { FaStethoscope, FaAmbulance, FaVial, FaPills, FaHeartbeat, FaBrain, FaBone, FaBaby, FaLungs } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function Departments() {
  const departments = [
    { name: 'Cardiology', icon: <FaHeartbeat className="text-5xl text-rose-500" />, desc: 'Expert heart care and surgery.' },
    { name: 'Neurology', icon: <FaBrain className="text-5xl text-purple-500" />, desc: 'Advanced brain and nervous system treatments.' },
    { name: 'Orthopedics', icon: <FaBone className="text-5xl text-orange-500" />, desc: 'Bone, joint and muscle care.' },
    { name: 'Pediatrics', icon: <FaBaby className="text-5xl text-teal-500" />, desc: 'Comprehensive care for children and infants.' },
    { name: 'Dermatology', icon: <FaStethoscope className="text-5xl text-sky-500" />, desc: 'Skin, hair and nail treatments.' },
    { name: 'General Medicine', icon: <FaStethoscope className="text-5xl text-gray-500" />, desc: 'Primary care and internal medicine.' },
    { name: 'Pulmonology', icon: <FaLungs className="text-5xl text-blue-500" />, desc: 'Treatment for respiratory tract diseases.' },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-sky-500 uppercase tracking-wider mb-2">Centers of Excellence</h2>
          <h1 className="text-4xl font-bold text-gray-900">Our Departments</h1>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">We offer a wide range of medical departments equipped with state-of-the-art facilities and staffed by expert specialists.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {departments.map((d, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center mb-6">
                {d.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{d.name}</h3>
              <p className="text-gray-500 mb-6 leading-relaxed">{d.desc}</p>
              <Link to={`/doctors?department=${d.name}`} className="btn-secondary w-full text-center block">
                View Doctors
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
