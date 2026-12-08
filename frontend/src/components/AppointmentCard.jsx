const STATUS_COLORS = {
  booked: '#2563eb',
  'checked-in': '#0d9488',
  'in-consultation': '#ea580c',
  completed: '#16a34a',
  cancelled: '#64748b',
};

function formatDateDDMMYYYY(dateInput) {
  if (!dateInput) return '';
  const parsed = new Date(dateInput);
  if (Number.isNaN(parsed.getTime())) return String(dateInput);

  const day = String(parsed.getUTCDate()).padStart(2, '0');
  const month = String(parsed.getUTCMonth() + 1).padStart(2, '0');
  const year = parsed.getUTCFullYear();
  return `${day}/${month}/${year}`;
}

function AppointmentCard({
  appointmentNo,
  doctorName,
  date,
  timeSlot,
  visitType,
  status,
  fee,
  onCancel,
}) {
  const badgeColor = STATUS_COLORS[status] || '#64748b';

  return (
    <article className="appointment-card">
      <div className="appointment-header">
        <span className="appointment-no">{appointmentNo}</span>
        <div className="badge-group">
          {visitType === 'video' && <span className="video-tag">VIDEO</span>}
          <span
            className="status-pill"
            style={{ backgroundColor: badgeColor }}
          >
            {status}
          </span>
        </div>
      </div>

      <p className="appointment-detail">
        <strong>Doctor:</strong> {doctorName}
      </p>
      <p className="appointment-detail">
        <strong>Date:</strong> {formatDateDDMMYYYY(date)}
      </p>
      <p className="appointment-detail">
        <strong>Time Slot:</strong> {timeSlot}
      </p>
      <p className="appointment-detail">
        <strong>Visit Type:</strong> {visitType}
      </p>
      <p className="appointment-detail">
        <strong>Fee:</strong> ₹{fee}
      </p>

      {status === 'booked' && (
        <div className="appointment-actions">
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={() => onCancel(appointmentNo)}
          >
            Cancel
          </button>
        </div>
      )}
    </article>
  );
}

export default AppointmentCard;
