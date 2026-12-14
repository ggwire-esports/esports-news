import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <Link className="brand footer-brand" to="/">GG<span>WIRE</span><i aria-hidden="true">.</i></Link>
          <p>One hub. Every game. Stay in the loop.</p>
        </div>
        <div className="footer-meta">
          <p>News data: <a href="https://gnews.io" target="_blank" rel="noreferrer">GNews</a></p>
          <p>Match data: <a href="https://pandascore.co" target="_blank" rel="noreferrer">PandaScore</a></p>
          <small>© {new Date().getFullYear()} GGWire. Built for CPIT-405.</small>
        </div>
      </div>
    </footer>
  );
}
