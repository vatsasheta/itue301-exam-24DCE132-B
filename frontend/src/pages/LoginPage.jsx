import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function LoginPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) {
      setMessage('Please enter email and password.');
      return;
    }
    const demoUser = {
      id: 'preview-user',
      name: name || email.split('@')[0],
      email,
      role: 'patient',
    };
    login(demoUser, 'preview-token');
    navigate('/my-appointments');
  }

  return (
    <section className="card form-card">
      <h1 className="page-title">
        {isRegister ? 'Patient Registration' : 'MediSlot Login'}
      </h1>

      {message && <div className="alert alert-error">{message}</div>}

      <form onSubmit={handleSubmit}>
        {isRegister && (
          <>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone (10 digits)</label>
              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="9876543210"
                pattern="[0-9]{10}"
                required
              />
            </div>
          </>
        )}

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
          {isRegister ? 'Register' : 'Sign In'}
        </button>
      </form>

      <p className="auth-toggle">
        {isRegister ? 'Already have an account? ' : 'New patient? '}
        <button
          type="button"
          className="link-btn"
          onClick={() => {
            setIsRegister((prev) => !prev);
            setMessage('');
          }}
        >
          {isRegister ? 'Sign In' : 'Create Account'}
        </button>
      </p>
    </section>
  );
}

export default LoginPage;
