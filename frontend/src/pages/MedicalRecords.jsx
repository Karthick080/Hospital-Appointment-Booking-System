import { useState, useEffect } from 'react';
import api from '../services/api';
import { FiActivity, FiFileText } from 'react-icons/fi';

export default function MedicalRecords() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    try {
      // Assuming api wrapper supports generic GET
      const res = await api.get('/records/medical-records');
      setRecords(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Loading records...</div>;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Medical Records</h1>
          <p className="text-gray-500 text-sm mt-1">View your past consultation notes and diagnoses.</p>
        </div>
      </div>

      {records.length === 0 ? (
        <div className="bg-white rounded-2xl p-16 text-center shadow-sm border border-gray-100">
          <div className="w-20 h-20 bg-purple-50 text-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl"><FiActivity /></div>
          <p className="text-gray-900 font-bold text-lg mb-2">No Records Found</p>
          <p className="text-gray-500 mb-6 max-w-md mx-auto">You do not have any medical records available yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {records.map(record => (
            <div key={record.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-4 border-b border-gray-50 pb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center text-xl shrink-0"><FiActivity /></div>
                  <div>
                    <h3 className="font-bold text-gray-900">Dr. {record.doctor_name}</h3>
                    <p className="text-sm text-gray-500">{record.specialization}</p>
                  </div>
                </div>
                <div className="text-sm font-semibold text-gray-500 bg-gray-50 px-4 py-2 rounded-lg">
                  {new Date(record.record_date).toLocaleDateString()}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Diagnosis</h4>
                <p className="text-gray-900 mb-4">{record.diagnosis}</p>
                
                <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Doctor's Notes</h4>
                <p className="text-gray-600 bg-gray-50 p-4 rounded-xl border border-gray-100">{record.notes || 'No additional notes.'}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
