import { Link } from 'react-router-dom';
import { FiSearch, FiClock, FiShield, FiHeart, FiPhoneCall, FiActivity, FiUserPlus, FiStar, FiArrowRight } from 'react-icons/fi';
import { FaStethoscope, FaAmbulance, FaVial, FaPills, FaHeartbeat, FaBrain, FaBone, FaBaby } from 'react-icons/fa';

export default function Home() {
  const departments = [
    { name: 'Cardiology', icon: <FaHeartbeat className="text-4xl text-rose-500" />, desc: 'Expert heart care and surgery.' },
    { name: 'Neurology', icon: <FaBrain className="text-4xl text-purple-500" />, desc: 'Advanced brain and nervous system treatments.' },
    { name: 'Orthopedics', icon: <FaBone className="text-4xl text-orange-500" />, desc: 'Bone, joint and muscle care.' },
    { name: 'Pediatrics', icon: <FaBaby className="text-4xl text-teal-500" />, desc: 'Comprehensive care for children and infants.' },
  ];

  const services = [
    { name: 'Doctor Consultation', icon: <FaStethoscope className="text-sky-500 text-3xl" /> },
    { name: 'Emergency Care', icon: <FiActivity className="text-rose-500 text-3xl" /> },
    { name: 'Pharmacy', icon: <FaPills className="text-emerald-500 text-3xl" /> },
    { name: 'Laboratory', icon: <FaVial className="text-purple-500 text-3xl" /> },
    { name: 'Ambulance', icon: <FaAmbulance className="text-amber-500 text-3xl" /> },
    { name: 'Health Checkup', icon: <FiHeart className="text-pink-500 text-3xl" /> },
  ];

  const doctors = [
    { name: 'Dr. Ravi Kumar', spec: 'Cardiologist', exp: '12 Years', img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80' },
    { name: 'Dr. Priya Sharma', spec: 'Dermatologist', exp: '8 Years', img: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=400&q=80' },
    { name: 'Dr. Arjun Mehta', spec: 'General Physician', exp: '10 Years', img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80' },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-sky-50 to-white overflow-hidden border-b border-gray-100">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-sky-100 rounded-bl-[100px] opacity-30 transform translate-x-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-32 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="stagger">
              <span className="inline-block py-1.5 px-4 rounded-full bg-sky-100 text-sky-700 text-sm font-semibold mb-6 shadow-sm border border-sky-200">
                Welcome to MediCare Hospital
              </span>
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6">
                Your Health, <br/><span className="text-sky-500">Our Priority.</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
                Experience world-class healthcare with our team of expert specialists. Advanced facilities, compassionate care, and a commitment to your well-being.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <Link to="/doctors" className="btn-primary text-lg px-8 py-3.5 shadow-lg shadow-sky-500/30">Book an Appointment</Link>
                <Link to="/departments" className="btn-secondary text-lg px-8 py-3.5 bg-white">Find a Doctor</Link>
              </div>
              
              <div className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-gray-100 inline-flex">
                <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center text-rose-600 shrink-0">
                  <FiPhoneCall className="text-xl" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">24/7 Emergency Service</p>
                  <p className="text-xl font-bold text-gray-900">108-MEDICARE</p>
                </div>
              </div>
            </div>
            
            <div className="relative hidden lg:block animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <img 
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800" 
                alt="Hospital Building" 
                className="rounded-[40px] shadow-2xl object-cover h-[550px] w-full border-8 border-white"
              />
              {/* Floating Cards */}
              <div className="absolute top-12 -left-12 bg-white p-5 rounded-2xl shadow-xl flex items-center gap-4 animate-fade-in" style={{ animationDelay: '500ms' }}>
                <div className="w-14 h-14 bg-sky-100 rounded-full flex items-center justify-center text-sky-500 text-2xl"><FiUserPlus /></div>
                <div>
                  <p className="font-bold text-gray-900 text-xl">100+</p>
                  <p className="text-sm text-gray-500">Expert Doctors</p>
                </div>
              </div>
              <div className="absolute bottom-20 -right-8 bg-white p-5 rounded-2xl shadow-xl flex items-center gap-4 animate-fade-in" style={{ animationDelay: '700ms' }}>
                <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-500 text-2xl"><FiStar /></div>
                <div>
                  <p className="font-bold text-gray-900 text-xl">4.9/5</p>
                  <p className="text-sm text-gray-500">Patient Satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Services Section */}
      <section className="py-12 -mt-16 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Our Quick Services</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {services.map((s, i) => (
                <div key={i} className="flex flex-col items-center p-4 rounded-2xl hover:bg-sky-50 cursor-pointer transition-colors group">
                  <div className="w-16 h-16 bg-sky-50 group-hover:bg-white rounded-full flex items-center justify-center mb-3 shadow-sm transition-all duration-300 group-hover:scale-110">
                    {s.icon}
                  </div>
                  <span className="text-sm font-semibold text-gray-700 text-center">{s.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About MediCare */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1551076805-e18690c5e531?w=800&q=80" alt="About us" className="rounded-3xl shadow-lg" />
              <div className="absolute -bottom-8 -right-8 bg-sky-500 text-white p-8 rounded-3xl shadow-xl hidden md:block">
                <p className="text-4xl font-bold mb-1">25+</p>
                <p className="text-sky-100">Years of Experience</p>
              </div>
            </div>
            <div>
              <h3 className="text-sky-500 font-bold uppercase tracking-wider mb-2">About MediCare</h3>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">World-class facilities and patient-focused healthcare.</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Founded in 1998, MediCare Hospital has grown to become a premier healthcare institution. We combine the latest medical technology with compassionate care to ensure the best possible outcomes for our patients.
              </p>
              <ul className="space-y-4 mb-8">
                {['Highly Qualified Medical Professionals', 'State-of-the-art Technology & Equipment', '24/7 Emergency & Trauma Care', 'Comprehensive Patient Services'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                    <FiShield className="text-sky-500" /> {item}
                  </li>
                ))}
              </ul>
              <Link to="/about" className="btn-primary">Learn More About Us</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Departments Preview */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h3 className="text-sky-500 font-bold uppercase tracking-wider mb-2">Our Departments</h3>
              <h2 className="text-4xl font-bold text-gray-900">Centers of Excellence</h2>
            </div>
            <Link to="/departments" className="hidden md:flex items-center gap-2 text-sky-600 font-semibold hover:text-sky-700">
              View All <FiArrowRight />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {departments.map((d, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300 group">
                <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-sky-50 transition-colors">
                  {d.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{d.name}</h3>
                <p className="text-gray-500 mb-6 text-sm leading-relaxed">{d.desc}</p>
                <Link to={`/doctors?department=${d.name}`} className="text-sky-500 font-semibold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                  View Doctors <FiArrowRight />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Doctors */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-sky-500 font-bold uppercase tracking-wider mb-2">Meet Our Specialists</h3>
            <h2 className="text-4xl font-bold text-gray-900">Top Rated Doctors</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {doctors.map((doc, i) => (
              <div key={i} className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300">
                <img src={doc.img} alt={doc.name} className="w-full h-64 object-cover" />
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{doc.name}</h3>
                  <p className="text-sky-600 font-medium mb-4">{doc.spec}</p>
                  <div className="flex justify-center gap-4 text-sm text-gray-500 mb-6">
                    <span className="flex items-center gap-1"><FiClock /> {doc.exp} Exp</span>
                    <span className="flex items-center gap-1"><FiStar className="text-amber-400" /> 4.9 Rating</span>
                  </div>
                  <Link to="/doctors" className="btn-secondary w-full block">Book Appointment</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="py-16 bg-rose-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl font-bold mb-4">Need Emergency Medical Care?</h2>
          <p className="text-rose-100 text-xl mb-8">Our emergency team is available 24/7 to provide immediate medical assistance.</p>
          <a href="tel:108MEDICARE" className="inline-flex items-center gap-3 bg-white text-rose-600 text-2xl font-bold px-10 py-4 rounded-full hover:bg-rose-50 transition-colors shadow-lg">
            <FiPhoneCall /> 108-MEDICARE
          </a>
        </div>
      </section>
    </div>
  );
}
