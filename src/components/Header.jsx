import { NavLink, Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" to="/" aria-label="GGWire home">
          GG<span>WIRE</span><i aria-hidden="true">.</i>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" end>News</NavLink>
          <NavLink to="/games">Games</NavLink>
        </nav>
        <Link className="header-admin" to="/admin">Admin portal <span aria-hidden="true">↗</span></Link>
      </div>
    </header>
  );
}
