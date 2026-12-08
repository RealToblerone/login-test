import { AuthProvider, useAuth } from './AuthContext';
import { LoginForm, SignupForm } from './AuthForms';
import { Dashboard } from './Dashboard';
import './App.css';

function AppContent() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="app loading">
        <div className="spinner"></div>
        <p>Initializing...</p>
      </div>
    );
  }

  if (!user) {
    return <AuthPage />;
  }

  return <Dashboard />;
}

function AuthPage() {
  const [mode, setMode] = useState('login');

  return (
    <div className="app auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <h1>Login Test</h1>
          <p>Cross-device persistence demo with Firebase</p>
        </div>
        <div className="auth-tabs">
          <button
            className={mode === 'login' ? 'active' : ''}
            onClick={() => setMode('login')}
          >
            Login
          </button>
          <button
            className={mode === 'signup' ? 'active' : ''}
            onClick={() => setMode('signup')}
          >
            Sign Up
          </button>
        </div>
        {mode === 'login' ? <LoginForm /> : <SignupForm />}
        <div className="auth-footer">
          <p>Data persists across devices via Firebase Firestore</p>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;