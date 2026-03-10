import { useState } from 'react'
import { BLOG_POSTS, SUBJECTS } from '../data'
import s from './Admin.module.css'

const TABS = ['dashboard','formulas','pyq','blogs','settings']

export default function Admin() {
  const [tab, setTab] = useState('dashboard')
  const [blogTitle, setBlogTitle] = useState('')
  const [blogContent, setBlogContent] = useState('')
  const [blogCat, setBlogCat] = useState('concepts')
  const [saved, setSaved] = useState(false)
  const [apiUrl, setApiUrl] = useState('http://localhost:8080')

  function saveBlog(e) {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const totalFormulas = Object.values(SUBJECTS).flatMap(s => s.topics).reduce((a, t) => a + t.formulas.length, 0)

  return (
    <div className={`wrap enter ${s.wrap}`}>
      <div className={s.header}>
        <div>
          <div className={s.adminBadge}><i className="bi bi-shield-lock-fill" /> Admin Panel</div>
          <div className="sec-title">QuickRevise Admin</div>
          <div className="sec-sub">Manage content, blogs, and platform settings</div>
        </div>
      </div>

      <div className={s.layout}>
        {/* Sidebar */}
        <aside className={s.sidebar}>
          {TABS.map(t => (
            <button key={t} className={`${s.sbBtn} ${tab === t ? s.sbActive : ''}`} onClick={() => setTab(t)}>
              <i className={`bi bi-${
                t === 'dashboard' ? 'grid' :
                t === 'formulas'  ? 'calculator' :
                t === 'pyq'       ? 'archive' :
                t === 'blogs'     ? 'pencil-square' :
                'gear'
              }`} />
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </aside>

        {/* Content */}
        <div className={s.content}>

          {/* DASHBOARD */}
          {tab === 'dashboard' && (
            <div className={`${s.panel} enter`}>
              <div className={s.panelTitle}>Dashboard</div>
              <div className={s.dashGrid}>
                {[
                  { label:'Total Formulas', value: totalFormulas, icon:'bi-calculator', color:'var(--blue-lt)' },
                  { label:'Blog Posts',     value: BLOG_POSTS.length, icon:'bi-pencil-square', color:'var(--purple)' },
                  { label:'PYQ Count',      value: 8, icon:'bi-archive', color:'var(--amber)' },
                  { label:'Subjects',       value: Object.keys(SUBJECTS).length, icon:'bi-book', color:'var(--green)' },
                ].map(d => (
                  <div key={d.label} className={s.dashCard}>
                    <i className={`bi ${d.icon}`} style={{ color: d.color, fontSize:'1.4rem', marginBottom:10 }} />
                    <div className={s.dashVal} style={{ color: d.color }}>{d.value}</div>
                    <div className={s.dashLabel}>{d.label}</div>
                  </div>
                ))}
              </div>
              <div className={s.quickLinks}>
                <div className={s.panelSubTitle}>Quick Actions</div>
                {[
                  { label:'Add New Blog Post', tab:'blogs', icon:'bi-plus-circle' },
                  { label:'Add Formula',       tab:'formulas', icon:'bi-plus-circle' },
                  { label:'Add PYQ',           tab:'pyq', icon:'bi-plus-circle' },
                  { label:'Settings',          tab:'settings', icon:'bi-gear' },
                ].map(q => (
                  <button key={q.tab} className={s.quickBtn} onClick={() => setTab(q.tab)}>
                    <i className={`bi ${q.icon}`} /> {q.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* BLOGS */}
          {tab === 'blogs' && (
            <div className={`${s.panel} enter`}>
              <div className={s.panelTitle}>Blog Manager</div>

              {/* Existing posts */}
              <div className={s.panelSubTitle}>Published Posts ({BLOG_POSTS.length})</div>
              <div className={s.postList}>
                {BLOG_POSTS.map(p => (
                  <div key={p.id} className={s.postRow}>
                    <span className={s.postEmoji}>{p.emoji}</span>
                    <div className={s.postInfo}>
                      <div className={s.postTitle}>{p.title}</div>
                      <div className={s.postMeta}>{p.categoryLabel} · {p.date} · {p.readTime}</div>
                    </div>
                    <div className={s.postActions}>
                      <button className={s.actionBtn}><i className="bi bi-pencil" /></button>
                      <button className={s.actionBtn} style={{ color:'var(--red)' }}><i className="bi bi-trash" /></button>
                    </div>
                  </div>
                ))}
              </div>

              {/* New post form */}
              <div className={s.panelSubTitle} style={{ marginTop:28 }}>Write New Post</div>
              <form className={s.form} onSubmit={saveBlog}>
                <div className={s.formRow}>
                  <div className={s.fg}>
                    <label className={s.lbl}>Title</label>
                    <input className="fi" placeholder="Blog post title…" value={blogTitle} onChange={e => setBlogTitle(e.target.value)} required />
                  </div>
                  <div className={s.fg} style={{ maxWidth:180 }}>
                    <label className={s.lbl}>Category</label>
                    <select className="fi" value={blogCat} onChange={e => setBlogCat(e.target.value)}>
                      <option value="concepts">Concepts</option>
                      <option value="strategy">Strategy</option>
                      <option value="maths">Maths</option>
                      <option value="resources">Resources</option>
                      <option value="experience">Experience</option>
                    </select>
                  </div>
                </div>
                <div className={s.fg}>
                  <label className={s.lbl}>Content (HTML supported)</label>
                  <textarea className="fi" rows={10} placeholder="Write your blog content here. You can use HTML tags like &lt;h2&gt;, &lt;p&gt;, &lt;ul&gt;, &lt;strong&gt;, &lt;code&gt;…" value={blogContent} onChange={e => setBlogContent(e.target.value)} required />
                </div>
                <div className={s.formActions}>
                  {saved && <span className={s.savedMsg}><i className="bi bi-check-circle-fill" /> Saved successfully!</span>}
                  <button type="submit" className="btn btn-blue">
                    <i className="bi bi-cloud-arrow-up" /> Publish Post
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* FORMULAS */}
          {tab === 'formulas' && (
            <div className={`${s.panel} enter`}>
              <div className={s.panelTitle}>Formula Manager</div>
              <div className={s.infoBox}>
                <i className="bi bi-info-circle" />
                <span>Currently showing {totalFormulas} formulas across {Object.values(SUBJECTS).flatMap(s => s.topics).length} topics. Connect to Spring Boot backend to add/edit formulas dynamically.</span>
              </div>
              <form className={s.form} onSubmit={e => e.preventDefault()}>
                <div className={s.formRow}>
                  <div className={s.fg}>
                    <label className={s.lbl}>Subject</label>
                    <select className="fi"><option>Computer Science</option><option>Mechanical Engineering</option></select>
                  </div>
                  <div className={s.fg}>
                    <label className={s.lbl}>Topic</label>
                    <select className="fi"><option>Algorithms</option><option>DBMS</option><option>OS</option></select>
                  </div>
                  <div className={s.fg} style={{ maxWidth:130 }}>
                    <label className={s.lbl}>Difficulty</label>
                    <select className="fi"><option>Easy</option><option>Medium</option><option>Hard</option></select>
                  </div>
                </div>
                <div className={s.fg}>
                  <label className={s.lbl}>Formula Name</label>
                  <input className="fi" placeholder="e.g. Master Theorem" />
                </div>
                <div className={s.fg}>
                  <label className={s.lbl}>Formula Expression</label>
                  <input className="fi" placeholder="e.g. T(n) = aT(n/b) + f(n)" style={{ fontFamily:'var(--mono)' }} />
                </div>
                <div className={s.fg}>
                  <label className={s.lbl}>Description</label>
                  <textarea className="fi" rows={3} placeholder="Brief explanation of the formula…" />
                </div>
                <button type="submit" className="btn btn-blue"><i className="bi bi-plus-circle" /> Add Formula</button>
              </form>
            </div>
          )}

          {/* PYQ */}
          {tab === 'pyq' && (
            <div className={`${s.panel} enter`}>
              <div className={s.panelTitle}>PYQ Manager</div>
              <form className={s.form} onSubmit={e => e.preventDefault()}>
                <div className={s.formRow}>
                  <div className={s.fg}>
                    <label className={s.lbl}>Year</label>
                    <select className="fi"><option>GATE 2024</option><option>GATE 2023</option><option>GATE 2022</option><option>GATE 2021</option></select>
                  </div>
                  <div className={s.fg}>
                    <label className={s.lbl}>Subject</label>
                    <select className="fi"><option>Computer Science</option><option>Mechanical Engineering</option></select>
                  </div>
                  <div className={s.fg}>
                    <label className={s.lbl}>Difficulty</label>
                    <select className="fi"><option>Easy</option><option>Medium</option><option>Hard</option></select>
                  </div>
                </div>
                <div className={s.fg}>
                  <label className={s.lbl}>Question</label>
                  <textarea className="fi" rows={4} placeholder="Enter the PYQ question…" />
                </div>
                <div className={s.fg}>
                  <label className={s.lbl}>Answer / Explanation</label>
                  <textarea className="fi" rows={3} placeholder="Enter the correct answer with brief explanation…" />
                </div>
                <div className={s.fg}>
                  <label className={s.lbl}>Tags (comma separated)</label>
                  <input className="fi" placeholder="e.g. Algorithms, Sorting, Complexity" />
                </div>
                <button type="submit" className="btn btn-blue"><i className="bi bi-plus-circle" /> Add PYQ</button>
              </form>
            </div>
          )}

          {/* SETTINGS */}
          {tab === 'settings' && (
            <div className={`${s.panel} enter`}>
              <div className={s.panelTitle}>Settings</div>
              <div className={s.panelSubTitle}>Backend API</div>
              <div className={s.form}>
                <div className={s.fg}>
                  <label className={s.lbl}>Spring Boot API URL</label>
                  <input className="fi" value={apiUrl} onChange={e => setApiUrl(e.target.value)} />
                </div>
                <div className={s.fg}>
                  <label className={s.lbl}>JWT Token</label>
                  <input className="fi" type="password" placeholder="Paste your JWT token…" />
                </div>
                <div style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
                  <button className="btn btn-blue"><i className="bi bi-plug" /> Test Connection</button>
                  <button className="btn btn-outline"><i className="bi bi-save" /> Save Settings</button>
                </div>
              </div>
              <div className={s.infoBox} style={{ marginTop:24 }}>
                <i className="bi bi-info-circle" />
                <span>This frontend currently uses local data. Connect your Spring Boot backend to enable live data. See <strong>QuickRevise_Documentation.md</strong> for API endpoints.</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}
