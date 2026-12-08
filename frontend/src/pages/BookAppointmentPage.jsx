import { useState } from 'react';

const ALLOWED_TIME_SLOTS = [
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '12:30',
];

const SAMPLE_DOCTORS = [
  { _id: '1', name: 'Dr. Ananya Mehta', specialization: 'General Medicine', consultationFee: 500, isAvailable: true },
  { _id: '2', name: 'Dr. Rohan Patel', specialization: 'Cardiology', consultationFee: 1200, isAvailable: true },
  { _id: '3', name: 'Dr. Priya Nair', specialization: 'Dermatology', consultationFee: 750, isAvailable: true },
];

function BookAppointmentPage() {
  const [doctors] = useState(SAMPLE_DOCTORS);
  const [doctorId, setDoctorId] = useState(SAMPLE_DOCTORS[0]._id);
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState(ALLOWED_TIME_SLOTS[0]);
  const [visitType, setVisitType] = useState('in-person');
  const [feedback, setFeedback] = useState('');

  // Derive payable fee during render instead of storing in separate state
  const selectedDoctor = doctors.find((doc) => doc._id === doctorId);
  const payableFee = selectedDoctor
    ? visitType === 'video'
      ? Math.round(selectedDoctor.consultationFee * 0.8)
      : selectedDoctor.consultationFee
    : 0;

  function handleSubmit(e) {
    e.preventDefault();
    setFeedback(
      `Ready to book with ${selectedDoctor?.name} on ${date} at ${timeSlot} (${visitType}) for ₹${payableFee}.`
    );
  }

  return (
    <section className="card form-card">
      <h1 className="page-title">Book Appointment</h1>

      {feedback && <div className="alert alert-success">{feedback}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="doctor">Doctor</label>
          <select
            id="doctor"
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
            required
          >
            {doctors.map((doc) => (
              <option key={doc._id} value={doc._id} disabled={!doc.isAvailable}>
                {doc.name} — {doc.specialization} (₹{doc.consultationFee})
                {!doc.isAvailable ? ' [Unavailable]' : ''}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="timeSlot">Time Slot</label>
          <select
            id="timeSlot"
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            required
          >
            {ALLOWED_TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="visitType">Visit Type</label>
          <select
            id="visitType"
            value={visitType}
            onChange={(e) => setVisitType(e.target.value)}
            required
          >
            <option value="in-person">In-Person</option>
            <option value="video">Video (20% off)</option>
          </select>
        </div>

        <div className="fee-preview">Payable fee: ₹{payableFee}</div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
          Confirm Booking
        </button>
      </form>
    </section>
  );
}

export default BookAppointmentPage;
