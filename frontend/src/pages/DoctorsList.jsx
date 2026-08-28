import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { doctorAPI } from '../services/api';
import { FiSearch, FiStar, FiFilter, FiUser } from 'react-icons/fi';

const doctorImages = {
  'Dr. Ravi Kumar': 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=320&q=80',
  'Dr. Priya Sharma': 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=320&q=80',
  'Dr. Arjun Mehta': 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=320&q=80',
  'Dr. Kavitha Nair': 'https://images.unsplash.com/photo-1594824436998-d40328328b97?auto=format&fit=crop&w=320&q=80',
};

export default function DoctorsList() {
  const [doctors, setDoctors] = useState([]);
  const [specializations, setSpecializations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [spec, setSpec] = useState('');

  useEffect(() => {
    fetchData();
  }, [search, spec]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [docRes, specRes] = await Promise.all([
        doctorAPI.getAll({ search, specialization: spec }),
        doctorAPI.getSpecializations()
      ]);
      setDoctors(docRes.data.doctors);
      setSpecializations(specRes.data.specializations);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10 text-center animate-fade-in-up">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Find Your Doctor</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">Browse through our extensive list of highly qualified specialists and book your appointment easily.</p>
      </div>

      <div className="bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-gray-100 mb-10 flex flex-col md:flex-row gap-4 animate-fade-in-up" style={{animationDelay: '100ms'}}>
        <div className="relative flex-1">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
          <input
            type="text"
            placeholder="Search doctors by name or specialty..."
            className="input-field pl-12 h-14 text-base bg-gray-50 border-transparent focus:bg-white"
            value={search} onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="relative md:w-64">
          <FiFilter className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
          <select 
            className="input-field pl-12 h-14 text-base bg-gray-50 border-transparent focus:bg-white appearance-none"
            value={spec} onChange={(e) => setSpec(e.target.value)}
          >
            <option value="">All Specializations</option>
            {specializations.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="card h-64 animate-pulse flex flex-col justify-between">
              <div className="flex gap-4"><div className="w-16 h-16 bg-gray-200 rounded-full"></div><div className="flex-1"><div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div><div className="h-3 bg-gray-200 rounded w-1/2"></div></div></div>
              <div className="h-10 bg-gray-200 rounded w-full"></div>
            </div>
          ))}
        </div>
      ) : doctors.length === 0 ? (
        <div className="text-center py-20">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 text-gray-400 mb-4"><FiSearch size={24} /></div>
          <h3 className="text-lg font-semibold text-gray-900">No doctors found</h3>
          <p className="text-gray-500">Try adjusting your search criteria</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger">
          {doctors.map(doctor => (
            <div key={doctor.id} className="card hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col">
              <div className="flex gap-4 mb-4">
                {doctorImages[doctor.name] ? (
                  <img src={doctorImages[doctor.name]} alt={doctor.name} className="w-16 h-16 rounded-full object-cover shrink-0" />
                ) : <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center text-sky-500 shrink-0"><FiUser size={32} /></div>}
                <div>
                  <h3 className="font-bold text-lg text-gray-900">{doctor.name}</h3>
                  <p className="text-sky-600 font-medium text-sm mb-1">{doctor.specialization}</p>
                  <p className="text-xs text-gray-500">{doctor.qualification}</p>
                </div>
              </div>
              
              <div className="mt-2 mb-6 flex-1 space-y-2 text-sm text-gray-600">
                <div className="flex justify-between items-center bg-gray-50 p-2 rounded-lg">
                  <span className="flex items-center gap-1"><FiStar className="text-amber-400 fill-current" /> Experience</span>
                  <span className="font-semibold text-gray-900">{doctor.experience} Years</span>
                </div>
                <div className="flex justify-between items-center bg-gray-50 p-2 rounded-lg">
                  <span className="flex items-center gap-1">Consultation</span>
                  <span className="font-semibold text-gray-900">₹{doctor.consultation_fee}</span>
                </div>
              </div>
              
              <Link to={`/doctors/${doctor.id}`} className="btn-secondary w-full text-center">View Profile & Book</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
