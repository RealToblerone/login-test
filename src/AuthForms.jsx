import { useState } from 'react';
import { useAuth } from './AuthContext';

export function LoginForm() {
  const { login, firebaseUnavailable, error: authError } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <h2>Login</h2>
      {firebaseUnavailable && (
        <div className="error warning">
          ⚠️ Firebase not configured. Authentication won't work until you add valid Firebase credentials.
          <br />
          <small>See README.md for setup instructions.</small>
        </div>
      )}
      {(error || authError) && <div className="error">{error || authError}</div>}
      <div className="form-group">
        <label htmlFor="login-email">Email</label>
        <input
          id="login-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
          disabled={firebaseUnavailable}
        />
      </div>
      <div className="form-group">
        <label htmlFor="login-password">Password</label>
        <input
          id="login-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="current-password"
          disabled={firebaseUnavailable}
        />
      </div>
      <button type="submit" disabled={loading || firebaseUnavailable} className="btn btn-primary">
        {loading ? 'Logging in...' : firebaseUnavailable ? 'Firebase not configured' : 'Login'}
      </button>
    </form>
  );
}

export function SignupForm() {
  const { signup, firebaseUnavailable, error: authError } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      await signup(email, password, displayName);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <h2>Sign Up</h2>
      {firebaseUnavailable && (
        <div className="error warning">
          ⚠️ Firebase not configured. Authentication won't work until you add valid Firebase credentials.
          <br />
          <small>See README.md for setup instructions.</small>
        </div>
      )}
      {(error || authError) && <div className="error">{error || authError}</div>}
      <div className="form-group">
        <label htmlFor="signup-name">Display Name</label>
        <input
          id="signup-name"
          type="text"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          placeholder="Optional"
          autoComplete="name"
          disabled={firebaseUnavailable}
        />
      </div>
      <div className="form-group">
        <label htmlFor="signup-email">Email</label>
        <input
          id="signup-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
          disabled={firebaseUnavailable}
        />
      </div>
      <div className="form-group">
        <label htmlFor="signup-password">Password</label>
        <input
          id="signup-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
          autoComplete="new-password"
          disabled={firebaseUnavailable}
        />
      </div>
      <div className="form-group">
        <label htmlFor="signup-confirm">Confirm Password</label>
        <input
          id="signup-confirm"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          autoComplete="new-password"
          disabled={firebaseUnavailable}
        />
      </div>
      <button type="submit" disabled={loading || firebaseUnavailable} className="btn btn-primary">
        {loading ? 'Creating account...' : firebaseUnavailable ? 'Firebase not configured' : 'Sign Up'}
      </button>
    </form>
  );
}