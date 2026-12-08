import { useState } from 'react';
import AppointmentCard from '../components/AppointmentCard';

function MyAppointmentsPage() {
  const [appointments] = useState([]);

  function handleCancel(appointmentNo) {
    console.log('Cancel clicked for:', appointmentNo);
  }

  return (
    <section>
      <h1 className="page-title">My Appointments</h1>
      {appointments.length === 0 ? (
        <div className="card">
          <p>No appointments found yet. Book an appointment to view it here.</p>
        </div>
      ) : (
        <div className="appointments-grid">
          {appointments.map((appt) => (
            <AppointmentCard
              key={appt._id}
              appointmentNo={appt.appointmentNo}
              doctorName={appt.doctorId?.name || 'Unknown Doctor'}
              date={appt.date}
              timeSlot={appt.timeSlot}
              visitType={appt.visitType}
              status={appt.status}
              fee={appt.fee}
              onCancel={handleCancel}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default MyAppointmentsPage;
