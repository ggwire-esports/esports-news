import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="container page-section not-found-page">
      <span className="eyebrow">404 / WRONG ARENA</span>
      <h1>That page<br /><span>doesn’t exist.</span></h1>
      <p>The link may be outdated, or the page may have moved.</p>
      <Link className="button" to="/">Back to GGWire</Link>
    </main>
  );
}
