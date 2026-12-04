import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <NavLink to="/" className="brand">
          <span className="brand-mark">☁</span>
          <span className="brand-text">CloudPioneer</span>
        </NavLink>
        <nav className="nav-links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Beranda
          </NavLink>
          <NavLink to="/team" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Profil Anggota
          </NavLink>
        </nav>
      </div>
    </header>
  )
}