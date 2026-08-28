import { useState, useEffect } from 'react';
import { appointmentAPI } from '../services/api';
import { FiCalendar, FiClock, FiUser, FiActivity, FiFileText, FiCheckCircle, FiXCircle } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function PatientDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const res = await appointmentAPI.getMyAppointments();
      setAppointments(res.data.appointments);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const upcomingAppts = appointments.filter(a => a.status === 'confirmed' || a.status === 'pending');
  const completedAppts = appointments.filter(a => a.status === 'completed');
  const cancelledAppts = appointments.filter(a => a.status === 'cancelled');

  if (loading) return <div className="p-8 text-center text-gray-500">Loading dashboard...</div>;

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Patient Dashboard</h1>
        <p className="text-gray-500">Welcome back! Here's an overview of your health profile.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 stagger">
        <div className="card border-l-4 border-sky-500 flex items-center justify-between hover:-translate-y-1 transition-transform">
          <div>
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Upcoming</p>
            <p className="text-3xl font-bold text-gray-900">{upcomingAppts.length}</p>
          </div>
          <div className="w-12 h-12 bg-sky-100 text-sky-500 rounded-full flex items-center justify-center text-xl"><FiCalendar /></div>
        </div>
        
        <div className="card border-l-4 border-emerald-500 flex items-center justify-between hover:-translate-y-1 transition-transform">
          <div>
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Completed</p>
            <p className="text-3xl font-bold text-gray-900">{completedAppts.length}</p>
          </div>
          <div className="w-12 h-12 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center text-xl"><FiCheckCircle /></div>
        </div>

        <div className="card border-l-4 border-rose-500 flex items-center justify-between hover:-translate-y-1 transition-transform">
          <div>
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Cancelled</p>
            <p className="text-3xl font-bold text-gray-900">{cancelledAppts.length}</p>
          </div>
          <div className="w-12 h-12 bg-rose-100 text-rose-500 rounded-full flex items-center justify-center text-xl"><FiXCircle /></div>
        </div>

        <div className="card border-l-4 border-purple-500 flex items-center justify-between hover:-translate-y-1 transition-transform">
          <div>
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Records</p>
            <p className="text-3xl font-bold text-gray-900">0</p>
          </div>
          <div className="w-12 h-12 bg-purple-100 text-purple-500 rounded-full flex items-center justify-center text-xl"><FiActivity /></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Next Appointment */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-end">
            <h2 className="text-xl font-bold text-gray-900">Next Appointment</h2>
            <Link to="/patient/appointments" className="text-sm font-semibold text-sky-600 hover:text-sky-700">View All</Link>
          </div>
          
          {upcomingAppts.length > 0 ? (
            <div className="bg-gradient-to-r from-sky-500 to-sky-600 rounded-3xl p-8 text-white shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 ${upcomingAppts[0].status === 'confirmed' ? 'bg-emerald-400 text-white' : 'bg-amber-400 text-amber-900'}`}>
                    {upcomingAppts[0].status.toUpperCase()}
                  </span>
                  <h3 className="text-2xl font-bold mb-1">Dr. {upcomingAppts[0].doctor_name}</h3>
                  <p className="text-sky-100 mb-6">{upcomingAppts[0].specialization}</p>
                  
                  <div className="flex flex-wrap gap-6 text-sm font-medium">
                    <div className="flex items-center gap-2">
                      <FiCalendar className="text-sky-200 text-lg" />
                      {new Date(upcomingAppts[0].appointment_date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                    <div className="flex items-center gap-2">
                      <FiClock className="text-sky-200 text-lg" />
                      {upcomingAppts[0].appointment_time}
                    </div>
                  </div>
                </div>
                <div className="shrink-0 bg-white/20 backdrop-blur-md p-4 rounded-2xl border border-white/30 text-center min-w-[120px]">
                  <p className="text-xs text-sky-100 uppercase tracking-wide mb-1">Token No.</p>
                  <p className="text-3xl font-bold">#{upcomingAppts[0].id}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-dashed border-gray-300 rounded-3xl p-10 text-center">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 mx-auto mb-4 text-2xl">
                <FiCalendar />
              </div>
              <p className="text-gray-500 mb-4">You don't have any upcoming appointments.</p>
              <Link to="/doctors" className="btn-primary">Book an Appointment</Link>
            </div>
          )}
        </div>

        {/* Recent Activity */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 h-full">
            <div className="space-y-6">
              {appointments.slice(0, 4).map((appt, i) => (
                <div key={i} className="flex gap-4 relative">
                  {i !== Math.min(appointments.length, 4) - 1 && (
                    <div className="absolute left-[19px] top-10 bottom-[-24px] w-0.5 bg-gray-100"></div>
                  )}
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 z-10 
                    ${appt.status === 'confirmed' ? 'bg-sky-100 text-sky-600' 
                    : appt.status === 'completed' ? 'bg-emerald-100 text-emerald-600'
                    : appt.status === 'cancelled' ? 'bg-rose-100 text-rose-600'
                    : 'bg-amber-100 text-amber-600'}`}>
                    {appt.status === 'completed' ? <FiCheckCircle /> : appt.status === 'cancelled' ? <FiXCircle /> : <FiCalendar />}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Appointment {appt.status}
                    </p>
                    <p className="text-xs text-gray-500 mb-1">with Dr. {appt.doctor_name}</p>
                    <p className="text-xs text-gray-400">{new Date(appt.created_at).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
              {appointments.length === 0 && (
                <p className="text-sm text-gray-500 text-center py-4">No recent activity.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
