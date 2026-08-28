import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doctorAPI } from '../services/api';
import { FiUser, FiCalendar, FiClock, FiStar, FiAward, FiInfo } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const doctorImages = {
  'Dr. Ravi Kumar': 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=500&q=80',
  'Dr. Priya Sharma': 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=500&q=80',
  'Dr. Arjun Mehta': 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=500&q=80',
  'Dr. Kavitha Nair': 'https://images.unsplash.com/photo-1594824436998-d40328328b97?auto=format&fit=crop&w=500&q=80',
};

export default function DoctorDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const res = await doctorAPI.getById(id);
        setDoctor(res.data.doctor);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctor();
  }, [id]);

  if (loading) return <div className="flex justify-center items-center h-[60vh]"><div className="w-10 h-10 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div></div>;
  if (!doctor) return <div className="text-center py-20 text-xl font-semibold text-gray-600">Doctor not found.</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in-up">
        {/* Header Cover */}
        <div className="h-32 bg-gradient-to-r from-sky-400 to-sky-600"></div>
        
        <div className="px-8 pb-8 relative">
          {/* Avatar */}
          <div className="absolute -top-16 left-8 w-32 h-32 bg-white rounded-full p-2 shadow-lg">
            {doctorImages[doctor.name] ? <img src={doctorImages[doctor.name]} alt={doctor.name} className="w-full h-full rounded-full object-cover" /> : <div className="w-full h-full bg-sky-100 rounded-full flex items-center justify-center text-sky-500"><FiUser size={56} /></div>}
          </div>
          
          {/* Action Button */}
          <div className="absolute top-4 right-8">
            <button 
              onClick={() => isAuthenticated ? navigate(`/book/${doctor.id}`) : navigate('/login')} 
              className="btn-primary flex items-center gap-2 shadow-lg"
            >
              <FiCalendar /> Book Appointment
            </button>
          </div>

          <div className="pt-20">
            <h1 className="text-3xl font-bold text-gray-900">{doctor.name}</h1>
            <p className="text-lg text-sky-600 font-medium mt-1">{doctor.specialization}</p>
            
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gray-50 p-4 rounded-xl flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-sky-500 shadow-sm"><FiAward size={24} /></div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-semibold">Qualification</p>
                  <p className="font-semibold text-gray-900">{doctor.qualification || 'N/A'}</p>
                </div>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-amber-500 shadow-sm"><FiStar size={24} /></div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-semibold">Experience</p>
                  <p className="font-semibold text-gray-900">{doctor.experience} Years</p>
                </div>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-emerald-500 shadow-sm"><FiInfo size={24} /></div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-semibold">Consultation Fee</p>
                  <p className="font-semibold text-gray-900">₹{doctor.consultation_fee}</p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2">About Doctor</h3>
              <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                {doctor.bio || 'No biography available.'}
              </p>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
