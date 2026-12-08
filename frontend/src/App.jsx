import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <header className="navbar">
        <span className="navbar-brand">MediSlot Clinic</span>
      </header>
      <main className="container">
        <div className="card">
          <h1 className="page-title">MediSlot Appointment Booking System</h1>
          <p>Base project layout and styling initialized.</p>
        </div>
      </main>
    </AuthProvider>
  );
}

export default App;
