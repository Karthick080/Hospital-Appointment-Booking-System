import { FiActivity, FiHeart, FiClock, FiShield } from 'react-icons/fi';
import { FaStethoscope, FaAmbulance, FaVial, FaPills, FaXRay, FaBed, FaProcedures, FaSyringe } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function Services() {
  const services = [
    { name: 'Emergency Care', icon: <FiActivity className="text-4xl text-rose-500" />, desc: '24/7 trauma and emergency care with dedicated ambulances.' },
    { name: 'OP Consultation', icon: <FaStethoscope className="text-4xl text-sky-500" />, desc: 'Outpatient consultations with specialized doctors.' },
    { name: 'Laboratory Tests', icon: <FaVial className="text-4xl text-purple-500" />, desc: 'Advanced diagnostic labs for accurate medical testing.' },
    { name: 'Pharmacy', icon: <FaPills className="text-4xl text-emerald-500" />, desc: 'In-house pharmacy stocked with all essential medicines.' },
    { name: 'Ambulance', icon: <FaAmbulance className="text-4xl text-amber-500" />, desc: 'Fully equipped ICUs on wheels available 24/7.' },
    { name: 'Health Checkup', icon: <FiHeart className="text-4xl text-pink-500" />, desc: 'Comprehensive health packages for all age groups.' },
    { name: 'Radiology', icon: <FaXRay className="text-4xl text-indigo-500" />, desc: 'X-Ray, MRI, CT Scans, and Ultrasound services.' },
    { name: 'Intensive Care Unit', icon: <FaBed className="text-4xl text-cyan-500" />, desc: 'State-of-the-art ICUs with advanced life support.' },
    { name: 'Surgery', icon: <FaProcedures className="text-4xl text-teal-500" />, desc: 'Major and minor surgeries performed by expert surgeons.' },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-sky-500 uppercase tracking-wider mb-2">What We Offer</h2>
          <h1 className="text-4xl font-bold text-gray-900">Hospital Services</h1>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">We provide comprehensive medical services utilizing advanced technology and highly qualified professionals to ensure the best care.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((s, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="flex items-center justify-center w-16 h-16 bg-gray-50 rounded-2xl mb-6">
                {s.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{s.name}</h3>
              <p className="text-gray-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
        
        {/* Call to Action */}
        <div className="bg-gradient-to-r from-sky-500 to-sky-600 rounded-3xl p-12 text-center text-white shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4">Ready to experience premium healthcare?</h2>
            <p className="text-sky-100 mb-8 max-w-2xl mx-auto text-lg">Book an appointment online and consult with our expert specialists from the comfort of your home or visit us directly.</p>
            <div className="flex justify-center gap-4">
              <Link to="/doctors" className="bg-white text-sky-600 font-bold py-3 px-8 rounded-xl shadow-lg hover:bg-sky-50 transition-colors">
                Book Appointment
              </Link>
              <Link to="/contact" className="border-2 border-white/30 text-white font-bold py-3 px-8 rounded-xl hover:bg-white/10 transition-colors">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
