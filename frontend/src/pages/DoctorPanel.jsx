import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function DoctorPanel() {
  const { user } = useAuth();

  if (user?.role !== 'doctor') {
    return <Navigate to="/my-appointments" replace />;
  }

  return (
    <section className="card">
      <h1 className="page-title">Doctor Panel</h1>
      <p>
        Welcome, <strong>{user?.name}</strong>. Use this panel to manage
        consultation availability and advance patient appointment statuses.
      </p>
      <div className="fee-preview" style={{ marginTop: '1rem', marginBottom: 0 }}>
        Status workflow placeholder: booked → checked-in → in-consultation → completed
      </div>
    </section>
  );
}

export default DoctorPanel;
