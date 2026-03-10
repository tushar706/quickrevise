import { Link } from 'react-router-dom'
import s from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.inner}>
        <div className={s.top}>
          <div className={s.brand}>
            <div className={s.brandRow}>
              <span className={s.logo}>⚡</span>
              <span className={s.name}>QuickRevise</span>
            </div>
            <p>Last-minute revision for GATE aspirants. Structured formulas, PYQs, quiz mode — all in one place.</p>
            <div className={s.socials}>
              {['github','twitter-x','linkedin'].map(n => (
                <a key={n} href="#" className={s.social}><i className={`bi bi-${n}`} /></a>
              ))}
            </div>
          </div>

          <div className={s.cols}>
            <div className={s.col}>
              <div className={s.colH}>Platform</div>
              <Link to="/">Home</Link>
              <Link to="/revision">Start Revising</Link>
              <Link to="/pyq">PYQ Browser</Link>
              <Link to="/progress">My Progress</Link>
              <Link to="/blog">Blog</Link>
              <Link to="/admin" className={s.adminLink}>Admin Panel</Link>
            </div>
            <div className={s.col}>
              <div className={s.colH}>Subjects</div>
              <Link to="/revision?subject=mechanical">Mechanical Engineering</Link>
              <Link to="/revision?subject=cs">Computer Science</Link>
              <span className={s.soon}>Electrical (Soon)</span>
              <span className={s.soon}>Civil (Soon)</span>
            </div>
            <div className={s.col}>
              <div className={s.colH}>GATE Info</div>
              <a href="#">GATE 2025 Syllabus</a>
              <a href="#">Exam Pattern</a>
              <a href="#">Important Dates</a>
            </div>
          </div>
        </div>

        <div className={s.divider} />

        <div className={s.bottom}>
          <span>© 2025 QuickRevise. All rights reserved.</span>
          <span>Made with <span className={s.heart}>♥</span> by <span className={s.author}>Tushar Kant</span></span>
        </div>
      </div>
    </footer>
  )
}
