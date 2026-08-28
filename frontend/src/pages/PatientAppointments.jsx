import { useState, useEffect } from 'react';
import { appointmentAPI } from '../services/api';
import { FiCalendar, FiClock, FiUser, FiXCircle } from 'react-icons/fi';

export default function PatientAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await appointmentAPI.getMyAppointments();
      setAppointments(res.data.appointments);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const cancelAppointment = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) return;
    try {
      await appointmentAPI.updateStatus(id, 'cancelled');
      fetchAppointments();
    } catch (err) {
      alert('Failed to cancel appointment');
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Loading appointments...</div>;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Appointments</h1>
          <p className="text-gray-500 text-sm mt-1">Manage your upcoming and past consultations.</p>
        </div>
      </div>

      {appointments.length === 0 ? (
        <div className="bg-white rounded-2xl p-16 text-center shadow-sm border border-gray-100">
          <div className="w-20 h-20 bg-sky-50 text-sky-500 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl"><FiCalendar /></div>
          <p className="text-gray-900 font-bold text-lg mb-2">No Appointments Found</p>
          <p className="text-gray-500 mb-6 max-w-md mx-auto">You haven't booked any appointments yet. Search for a doctor to get started.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger">
          {appointments.map(appt => (
            <div key={appt.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all relative overflow-hidden group">
              <div className={`absolute top-0 left-0 w-1.5 h-full 
                ${appt.status === 'confirmed' ? 'bg-sky-500' 
                : appt.status === 'pending' ? 'bg-amber-400' 
                : appt.status === 'completed' ? 'bg-emerald-500' 
                : 'bg-gray-400'}`}></div>
              
              <div className="flex justify-between items-start mb-5 pl-2">
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">Dr. {appt.doctor_name}</h3>
                  <p className="text-sm text-sky-600 font-medium">{appt.specialization}</p>
                </div>
                <span className={`badge-${appt.status} capitalize shadow-sm`}>{appt.status}</span>
              </div>
              
              <div className="bg-gray-50 rounded-xl p-4 space-y-3 mb-5 pl-2 border border-gray-100">
                <div className="flex items-center gap-3 text-sm text-gray-700">
                  <FiCalendar className="text-sky-500 text-lg" /> 
                  <span className="font-medium">{new Date(appt.appointment_date).toLocaleDateString(undefined, { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-700">
                  <FiClock className="text-sky-500 text-lg" /> 
                  <span className="font-medium">{appt.appointment_time}</span>
                </div>
              </div>

              {appt.reason && (
                <div className="text-sm text-gray-600 mb-5 pl-2">
                  <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Reason for visit</span>
                  <p className="bg-gray-50 p-3 rounded-lg border border-gray-100">{appt.reason}</p>
                </div>
              )}

              {(appt.status === 'pending' || appt.status === 'confirmed') && (
                <button 
                  onClick={() => cancelAppointment(appt.id)}
                  className="w-full py-2.5 rounded-xl text-rose-600 text-sm font-bold bg-rose-50 hover:bg-rose-100 transition-colors flex items-center justify-center gap-2 ml-1"
                >
                  <FiXCircle className="text-lg" /> Cancel Appointment
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
