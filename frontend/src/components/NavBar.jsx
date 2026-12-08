import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function NavBar() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <header className="navbar">
      <Link to={token ? '/my-appointments' : '/'} className="navbar-brand">
        MediSlot Clinic
      </Link>

      <nav className="navbar-links">
        {!token && (
          <Link to="/" className="nav-link">
            Login
          </Link>
        )}

        {token && (
          <>
            <Link to="/book" className="nav-link">
              Book Appointment
            </Link>
            <Link to="/my-appointments" className="nav-link">
              My Appointments
            </Link>
            {user?.role === 'doctor' && (
              <Link to="/doctor" className="nav-link">
                Doctor Panel
              </Link>
            )}
            <span className="nav-user">
              {user?.name} ({user?.role})
            </span>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        )}
      </nav>
    </header>
  );
}

export default NavBar;
