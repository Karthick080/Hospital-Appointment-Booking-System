import { useState, useEffect } from 'react';
import { appointmentAPI } from '../services/api';
import { FiCalendar, FiClock, FiUser, FiPhone, FiCheck, FiX, FiCheckCircle } from 'react-icons/fi';

export default function DoctorDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await appointmentAPI.getDoctorAppointments();
      setAppointments(res.data.appointments);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await appointmentAPI.updateStatus(id, status);
      fetchAppointments();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">My Appointments (Doctor)</h1>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="table-th">Patient Details</th>
                <th className="table-th">Date & Time</th>
                <th className="table-th">Reason</th>
                <th className="table-th">Status</th>
                <th className="table-th text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {appointments.length === 0 ? (
                <tr><td colSpan="5" className="text-center py-8 text-gray-500">No appointments found.</td></tr>
              ) : (
                appointments.map(appt => (
                  <tr key={appt.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="table-td">
                      <div className="font-semibold text-gray-900 flex items-center gap-2"><FiUser className="text-gray-400"/> {appt.patient_name}</div>
                      <div className="text-xs text-gray-500 flex items-center gap-2 mt-1"><FiPhone className="text-gray-400"/> {appt.patient_phone || 'N/A'}</div>
                    </td>
                    <td className="table-td whitespace-nowrap">
                      <div className="flex items-center gap-2 text-gray-900"><FiCalendar className="text-sky-500"/> {new Date(appt.appointment_date).toLocaleDateString()}</div>
                      <div className="flex items-center gap-2 text-gray-600 mt-1"><FiClock className="text-sky-500"/> {appt.appointment_time}</div>
                    </td>
                    <td className="table-td max-w-xs truncate">{appt.reason || '-'}</td>
                    <td className="table-td"><span className={`badge-${appt.status} capitalize`}>{appt.status}</span></td>
                    <td className="table-td text-right">
                      {appt.status === 'pending' && (
                        <div className="flex justify-end gap-2">
                          <button onClick={() => updateStatus(appt.id, 'confirmed')} className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-500 hover:text-white transition-colors" title="Confirm"><FiCheck size={18} /></button>
                          <button onClick={() => updateStatus(appt.id, 'rejected')} className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-500 hover:text-white transition-colors" title="Reject"><FiX size={18} /></button>
                        </div>
                      )}
                      {appt.status === 'confirmed' && (
                        <button onClick={() => updateStatus(appt.id, 'completed')} className="btn-success py-1.5 px-3 text-xs flex items-center gap-1 ml-auto"><FiCheckCircle /> Mark Complete</button>
                      )}
                    </td>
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
