import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { createAdminPost, deleteAdminPost } from '../services/adminService';
import { validateImageFile, validatePostInput, formatDate } from '../utils/content';
import LoadingState from '../components/LoadingState';

const initialValues = { title: '', game: 'valorant', summary: '', content: '' };

export default function AdminDashboard() {
  const { user, signOut } = useAuth();
  const { games, adminPosts, refreshPosts, loading } = useData();
  const navigate = useNavigate();
  const formRef = useRef(null);
  const [values, setValues] = useState(initialValues);
  const [imageFile, setImageFile] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: '' }));
  }

  async function handlePublish(event) {
    event.preventDefault();
    const errors = validatePostInput(values);
    const imageError = validateImageFile(imageFile);
    if (imageError) errors.image = imageError;
    setFieldErrors(errors);
    setStatus({ type: '', message: '' });
    if (Object.keys(errors).length) return;

    setSubmitting(true);
    try {
      await createAdminPost({ values, imageFile, userId: user.id });
      await refreshPosts();
      setValues(initialValues);
      setImageFile(null);
      formRef.current?.reset();
      setStatus({ type: 'success', message: 'Your story has been published successfully.' });
    } catch (error) {
      setStatus({ type: 'error', message: `Publishing failed: ${error.message}` });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(post) {
    if (!window.confirm(`Delete “${post.title}”? This action cannot be undone.`)) return;
    setDeletingId(post.id);
    setStatus({ type: '', message: '' });
    try {
      await deleteAdminPost(post.id);
      await refreshPosts();
      setStatus({ type: 'success', message: 'The story was deleted.' });
    } catch (error) {
      setStatus({ type: 'error', message: `Delete failed: ${error.message}` });
    } finally {
      setDeletingId(null);
    }
  }

  async function handleSignOut() {
    try {
      await signOut();
      navigate('/admin', { replace: true });
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    }
  }

  return (
    <main className="container page-section admin-dashboard">
      <div className="admin-heading">
        <div><span className="eyebrow">GGWIRE CONTROL ROOM</span><h1>Content <span>studio.</span></h1><p>Publish original coverage and manage the GGWire editorial feed.</p></div>
        <button className="button button-secondary" type="button" onClick={handleSignOut}>Sign out</button>
      </div>
      {status.message && <div className={`notice ${status.type === 'success' ? 'notice-success' : 'notice-error'}`} role="status">{status.message}</div>}

      <div className="admin-grid">
        <section className="form-panel">
          <div className="panel-heading"><div><span className="eyebrow">NEW CONTENT</span><h2>Create a story</h2></div><span className="panel-number">01</span></div>
          <form ref={formRef} className="form-stack" onSubmit={handlePublish} noValidate>
            <label>Story title<input name="title" value={values.title} onChange={updateField} required minLength={5} maxLength={140} placeholder="Write a clear, specific headline" aria-invalid={Boolean(fieldErrors.title)} />{fieldErrors.title && <small className="field-error">{fieldErrors.title}</small>}</label>
            <label>Game<select name="game" value={values.game} onChange={updateField} required>{games.map((game) => <option key={game.id} value={game.id}>{game.name}</option>)}</select>{fieldErrors.game && <small className="field-error">{fieldErrors.game}</small>}</label>
            <label>Short summary <span className="label-hint">Shown on news cards · max 200 characters</span><textarea name="summary" rows="2" maxLength={200} value={values.summary} onChange={updateField} placeholder="Summarize the story in one or two sentences." aria-invalid={Boolean(fieldErrors.summary)} />{fieldErrors.summary && <small className="field-error">{fieldErrors.summary}</small>}<small className="character-count">{values.summary.length}/200</small></label>
            <label>Article body<textarea name="content" rows="8" value={values.content} onChange={updateField} required placeholder="Write the full article here…" aria-invalid={Boolean(fieldErrors.content)} />{fieldErrors.content && <small className="field-error">{fieldErrors.content}</small>}</label>
            <label>Cover image <span className="label-hint">Optional · JPG, PNG, or WebP · up to 5 MB</span><input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => setImageFile(event.target.files?.[0] || null)} aria-invalid={Boolean(fieldErrors.image)} />{fieldErrors.image && <small className="field-error">{fieldErrors.image}</small>}{imageFile && <small className="character-count">Selected: {imageFile.name}</small>}</label>
            <button className="button button-wide" type="submit" disabled={submitting}>{submitting ? 'Publishing story…' : 'Publish story'} <span aria-hidden="true">↗</span></button>
          </form>
        </section>

        <section className="form-panel published-panel">
          <div className="panel-heading"><div><span className="eyebrow">CONTENT LIBRARY</span><h2>Published stories</h2></div><span className="panel-number">{String(adminPosts.length).padStart(2, '0')}</span></div>
          {loading ? <LoadingState label="Loading published stories…" /> : adminPosts.length ? (
            <div className="admin-post-list">
              {adminPosts.map((post) => (
                <article className="admin-post-row" key={post.id}>
                  <div className="admin-post-info"><h3>{post.title}</h3><p>{games.find((game) => game.id === post.game)?.name || post.game} · {formatDate(post.publishedAt)}</p><Link to={post.url}>Preview story ↗</Link></div>
                  <button className="icon-button danger-button" type="button" onClick={() => handleDelete(post)} disabled={deletingId === post.id} aria-label={`Delete ${post.title}`}>{deletingId === post.id ? '…' : '×'}</button>
                </article>
              ))}
            </div>
          ) : <p className="empty-inline">No original stories have been published yet.</p>}
        </section>
      </div>
      <p className="admin-security-note">Publishing and deletion are also restricted by Supabase Row Level Security. Client-side access checks are not the only security layer.</p>
    </main>
  );
}
