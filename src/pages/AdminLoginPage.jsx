import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingState from '../components/LoadingState';

export default function AdminLoginPage() {
  const { signIn, session, isAdmin, loading, isConfigured, signOut } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (loading) return <main className="container page-section"><LoadingState label="Checking your session…" /></main>;
  if (session && isAdmin) return <Navigate to="/admin/dashboard" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await signIn(email.trim(), password);
    } catch (loginError) {
      setError(loginError.message || 'Sign-in failed. Check your credentials and try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="container page-section admin-page">
      <section className="form-panel narrow-panel">
        <span className="eyebrow">GGWIRE CONTROL ROOM</span>
        <h1>Admin <span>portal.</span></h1>
        <p className="panel-intro">Sign in with an account that has the administrator role to publish and manage original stories.</p>
        {!isConfigured ? (
          <div className="notice notice-warning" role="alert">
            <strong>Supabase is not configured.</strong>
            <p>Copy <code>.env.example</code> to <code>.env.local</code>, confirm the project URL and publishable key, then restart the development server.</p>
          </div>
        ) : session && !isAdmin ? (
          <div className="notice notice-warning" role="alert">
            <strong>This account is not an administrator.</strong>
            <p>Ask the project owner to set <code>app_metadata.role</code> to <code>admin</code> for this user in Supabase.</p>
            <button className="button button-secondary" type="button" onClick={() => signOut()}>Sign out</button>
          </div>
        ) : (
          <form className="form-stack" onSubmit={handleSubmit}>
            <label>Email address<input type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
            <label>Password<input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={6} /></label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button button-wide" type="submit" disabled={submitting}>{submitting ? 'Signing in…' : 'Sign in securely'} <span aria-hidden="true">→</span></button>
          </form>
        )}
        <Link className="back-link panel-back" to="/">← Return to GGWire</Link>
      </section>
    </main>
  );
}
