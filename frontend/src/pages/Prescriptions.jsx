import { useState, useEffect } from 'react';
import api from '../services/api';
import { FiFileText, FiClock } from 'react-icons/fi';
import { FaPills } from 'react-icons/fa';

export default function Prescriptions() {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  const fetchPrescriptions = async () => {
    try {
      const res = await api.get('/records/prescriptions');
      setPrescriptions(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Loading prescriptions...</div>;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Prescriptions</h1>
          <p className="text-gray-500 text-sm mt-1">View and manage your active and past prescriptions.</p>
        </div>
      </div>

      {prescriptions.length === 0 ? (
        <div className="bg-white rounded-2xl p-16 text-center shadow-sm border border-gray-100">
          <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl"><FaPills /></div>
          <p className="text-gray-900 font-bold text-lg mb-2">No Prescriptions Found</p>
          <p className="text-gray-500 mb-6 max-w-md mx-auto">You do not have any active prescriptions.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {prescriptions.map(pres => (
            <div key={pres.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-bl-[100px] -z-10"></div>
              
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-bold text-emerald-600 mb-1 flex items-center gap-2">
                    <FaPills /> {pres.medicine_name}
                  </h3>
                  <p className="text-sm font-semibold text-gray-700">{pres.dosage} • {pres.duration}</p>
                </div>
                <span className="text-xs font-bold text-gray-500 bg-gray-50 px-3 py-1 rounded-full border border-gray-200">
                  {new Date(pres.prescription_date).toLocaleDateString()}
                </span>
              </div>
              
              <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 mb-6">
                <p className="text-sm text-gray-700 leading-relaxed"><span className="font-bold text-emerald-700">Instructions:</span> {pres.instructions}</p>
              </div>

              <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center text-sm font-bold">Dr</div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Dr. {pres.doctor_name}</p>
                    <p className="text-xs text-gray-500">{pres.specialization}</p>
                  </div>
                </div>
                <button className="text-sm font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
                  <FiFileText /> View PDF
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
