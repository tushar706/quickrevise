import { NavLink, Link } from 'react-router-dom'
import s from './Navbar.module.css'

export default function Navbar() {
  return (
    <nav className={s.nav}>
      <div className={s.inner}>
        <Link to="/" className={s.brand}>
          <span className={s.logo}>⚡</span>
          QuickRevise
        </Link>

        <div className={s.links}>
          <NavLink to="/" end       className={({ isActive }) => isActive ? s.active : ''}>Home</NavLink>
          <NavLink to="/progress"   className={({ isActive }) => isActive ? s.active : ''}>My Progress</NavLink>
          <NavLink to="/pyq"        className={({ isActive }) => isActive ? s.active : ''}>
            PYQ <span className={s.pill}>2024</span>
          </NavLink>
          <NavLink to="/blog"       className={({ isActive }) => isActive ? s.active : ''}>Blog</NavLink>
          <NavLink to="/admin"      className={s.adminLink}>
            <i className="bi bi-shield-lock" /> Admin
          </NavLink>
        </div>

        <div className={s.user}>
          <div className={s.avatar}>TK</div>
          <span>Tushar</span>
          <i className="bi bi-chevron-down" style={{ fontSize: '.65rem' }} />
        </div>
      </div>
    </nav>
  )
}
