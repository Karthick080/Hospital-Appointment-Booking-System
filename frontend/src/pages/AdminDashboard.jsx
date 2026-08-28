import { useState, useEffect } from 'react';
import { adminAPI } from '../services/api';
import { FiUsers, FiUserPlus, FiCalendar, FiActivity } from 'react-icons/fi';

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await adminAPI.getDashboard();
        setData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div>Loading...</div>;

  const { stats, recent_appointments } = data;

  return (
    <div className="space-y-8 animate-fade-in-up">
      <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="stat-card">
          <div className="w-14 h-14 rounded-2xl bg-sky-100 flex items-center justify-center text-sky-500 text-2xl"><FiUsers /></div>
          <div><p className="text-sm font-medium text-gray-500">Total Patients</p><p className="text-2xl font-bold text-gray-900">{stats.total_patients}</p></div>
        </div>
        <div className="stat-card">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-500 text-2xl"><FiUserPlus /></div>
          <div><p className="text-sm font-medium text-gray-500">Total Doctors</p><p className="text-2xl font-bold text-gray-900">{stats.total_doctors}</p></div>
        </div>
        <div className="stat-card">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-500 text-2xl"><FiCalendar /></div>
          <div><p className="text-sm font-medium text-gray-500">Today's Appts</p><p className="text-2xl font-bold text-gray-900">{stats.today_appointments}</p></div>
        </div>
        <div className="stat-card">
          <div className="w-14 h-14 rounded-2xl bg-purple-100 flex items-center justify-center text-purple-500 text-2xl"><FiActivity /></div>
          <div><p className="text-sm font-medium text-gray-500">Pending Appts</p><p className="text-2xl font-bold text-gray-900">{stats.pending_appointments}</p></div>
        </div>
      </div>

      {/* Recent Appointments */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100"><h2 className="text-lg font-bold text-gray-900">Recent Appointments</h2></div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="table-th">Patient</th>
                <th className="table-th">Doctor</th>
                <th className="table-th">Date & Time</th>
                <th className="table-th">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recent_appointments.length === 0 ? (
                <tr><td colSpan="4" className="text-center py-6 text-gray-500">No recent appointments.</td></tr>
              ) : (
                recent_appointments.map(appt => (
                  <tr key={appt.id}>
                    <td className="table-td font-medium text-gray-900">{appt.patient_name}</td>
                    <td className="table-td">
                      <p className="font-medium text-gray-900">{appt.doctor_name}</p>
                      <p className="text-xs text-gray-500">{appt.specialization}</p>
                    </td>
                    <td className="table-td">
                      <p className="text-gray-900">{new Date(appt.appointment_date).toLocaleDateString()}</p>
                      <p className="text-xs text-gray-500">{appt.appointment_time}</p>
                    </td>
                    <td className="table-td"><span className={`badge-${appt.status} capitalize`}>{appt.status}</span></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
