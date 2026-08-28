/**
 * Generates time slots between start and end time
 * @param {string} startTime - HH:MM:SS
 * @param {string} endTime   - HH:MM:SS
 * @param {number} duration  - minutes per slot
 * @returns {string[]} Array of HH:MM:SS time strings
 */
function generateSlots(startTime, endTime, duration = 30) {
  const slots = [];
  const toMinutes = (t) => {
    const [h, m] = t.split(':').map(Number);
    return h * 60 + m;
  };
  const toTimeStr = (mins) => {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:00`;
  };

  let current = toMinutes(startTime);
  const end = toMinutes(endTime);

  while (current + duration <= end) {
    slots.push(toTimeStr(current));
    current += duration;
  }
  return slots;
}

module.exports = generateSlots;
