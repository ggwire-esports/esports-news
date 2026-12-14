import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingState from './LoadingState';

export default function ProtectedRoute({ children }) {
  const { session, loading, isAdmin, isConfigured, signOut } = useAuth();
  const location = useLocation();

  if (!isConfigured) return <Navigate to="/admin" replace state={{ setupRequired: true }} />;
  if (loading) return <LoadingState label="Checking administrator access…" />;
  if (!session) return <Navigate to="/admin" replace state={{ from: location.pathname }} />;
  if (!isAdmin) {
    return (
      <main className="container page-section">
        <section className="form-panel narrow-panel">
          <span className="eyebrow">ACCESS RESTRICTED</span>
          <h1>Administrator role required</h1>
          <p>Your account is signed in, but it does not have the administrator role. Ask the project owner to grant <code>app_metadata.role = admin</code>.</p>
          <button className="button button-secondary" type="button" onClick={() => signOut()}>Sign out</button>
        </section>
      </main>
    );
  }
  return children;
}
