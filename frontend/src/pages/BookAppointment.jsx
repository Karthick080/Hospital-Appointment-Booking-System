import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doctorAPI, scheduleAPI, appointmentAPI } from '../services/api';
import { useToast } from '../hooks/useToast';
import { FiCalendar, FiClock, FiCheckCircle } from 'react-icons/fi';

export default function BookAppointment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [doctor, setDoctor] = useState(null);
  const [date, setDate] = useState('');
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetchingSlots, setFetchingSlots] = useState(false);

  useEffect(() => {
    doctorAPI.getById(id).then(res => setDoctor(res.data.doctor)).catch(console.error);
    
    // Set tomorrow's date by default
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setDate(tomorrow.toISOString().split('T')[0]);
  }, [id]);

  useEffect(() => {
    if (date) {
      setFetchingSlots(true);
      setSelectedSlot(null);
      scheduleAPI.getSlots(id, date)
        .then(res => setSlots(res.data.slots || []))
        .catch(console.error)
        .finally(() => setFetchingSlots(false));
    }
  }, [date, id]);

  const handleBook = async () => {
    if (!selectedSlot) return toast.error('Please select a time slot.');
    setLoading(true);
    try {
      await appointmentAPI.book({
        doctor_id: id,
        appointment_date: date,
        appointment_time: selectedSlot,
        reason
      });
      // toast.success('Appointment booked successfully!');
      navigate('/patient/dashboard');
    } catch (err) {
      // toast.error(err.response?.data?.message || 'Failed to book appointment.');
      alert(err.response?.data?.message || 'Failed to book appointment.');
    } finally {
      setLoading(false);
    }
  };

  if (!doctor) return null;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 animate-fade-in-up">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
        <div className="border-b pb-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Book Appointment</h1>
          <p className="text-gray-500">Booking consultation with <span className="font-semibold text-gray-900">{doctor.name}</span> ({doctor.specialization})</p>
        </div>

        <div className="space-y-8">
          {/* Date Selection */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <FiCalendar className="text-sky-500" /> Select Date
            </label>
            <input 
              type="date" 
              className="input-field max-w-sm"
              value={date} 
              onChange={e => setDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          {/* Slot Selection */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <FiClock className="text-sky-500" /> Available Time Slots
            </label>
            
            {fetchingSlots ? (
              <div className="flex gap-2"><div className="w-4 h-4 rounded-full bg-sky-400 animate-bounce"></div><div className="w-4 h-4 rounded-full bg-sky-400 animate-bounce" style={{animationDelay: '100ms'}}></div><div className="w-4 h-4 rounded-full bg-sky-400 animate-bounce" style={{animationDelay: '200ms'}}></div></div>
            ) : slots.length === 0 ? (
              <div className="bg-gray-50 p-6 rounded-xl text-center border border-dashed border-gray-300 text-gray-500">
                No slots available for this date. Please try another date.
              </div>
            ) : (
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                {slots.map(slot => (
                  <button
                    key={slot.time}
                    disabled={!slot.available}
                    onClick={() => setSelectedSlot(slot.time)}
                    className={`py-3 px-2 rounded-xl text-sm font-medium transition-all duration-200 border
                      ${!slot.available ? 'bg-gray-100 text-gray-400 border-gray-100 cursor-not-allowed' 
                        : selectedSlot === slot.time 
                          ? 'bg-sky-500 text-white border-sky-500 shadow-md transform scale-105' 
                          : 'bg-white text-sky-700 border-sky-200 hover:border-sky-500 hover:bg-sky-50'
                      }`}
                  >
                    {slot.time.slice(0, 5)}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Reason */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">Reason for Visit (Optional)</label>
            <textarea 
              rows="3" 
              className="input-field resize-none" 
              placeholder="Briefly describe your symptoms or reason for consultation..."
              value={reason} onChange={e => setReason(e.target.value)}
            ></textarea>
          </div>

          {/* Action */}
          <div className="pt-4 border-t border-gray-100">
            <button 
              onClick={handleBook} 
              disabled={!selectedSlot || loading}
              className="btn-primary w-full py-4 text-lg flex items-center justify-center gap-2"
            >
              {loading ? <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <><FiCheckCircle /> Confirm Booking</>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
