import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BLOG_POSTS } from '../data'
import s from './Blog.module.css'

const CATS = ['all','strategy','concepts','maths','resources']

function BlogCard({ post, featured }) {
  const nav = useNavigate()
  return (
    <div className={`${s.card} ${featured ? s.featured : ''}`} onClick={() => nav(`/blog/${post.id}`)}>
      <div className={s.cover}><span>{post.emoji}</span></div>
      <div className={s.body}>
        {featured && <div className={s.featuredBadge}><i className="bi bi-star-fill" /> Featured</div>}
        <div className={s.cat}><i className="bi bi-tag" /> {post.categoryLabel}</div>
        <div className={s.title}>{post.title}</div>
        <div className={s.excerpt}>{post.excerpt}</div>
        <div style={{ display:'flex', gap:5, flexWrap:'wrap', marginBottom:12 }}>
          {post.tags.map(t => <span key={t} className="chip">{t}</span>)}
        </div>
        <div className={s.meta}>
          <span className={s.authorRow}>
            <span className={s.avatar} style={{ background: post.authorColor }}>{post.authorInitials}</span>
            <span>{post.author} · {post.date}</span>
          </span>
          <span className={s.readTime}>{post.readTime}</span>
        </div>
      </div>
    </div>
  )
}

export default function Blog() {
  const [cat,    setCat]    = useState('all')
  const [search, setSearch] = useState('')

  const filtered = BLOG_POSTS.filter(p =>
    (cat === 'all' || p.category === cat) &&
    (search === '' || p.title.toLowerCase().includes(search.toLowerCase()) || p.excerpt.toLowerCase().includes(search.toLowerCase()))
  )

  const featured  = filtered.find(p => p.featured)
  const rest      = filtered.filter(p => !p.featured || cat !== 'all' || search !== '')

  return (
    <div className={`wrap enter ${s.wrap}`}>
      <div className={s.header}>
        <div>
          <div className="sec-title">Blog</div>
          <div className="sec-sub">GATE tips, strategies &amp; concept deep-dives</div>
        </div>
        <div className={s.searchBox}>
          <i className="bi bi-search" />
          <input className="fi" placeholder="Search posts…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      {/* Filter pills */}
      <div className={s.filters}>
        {CATS.map(c => (
          <button key={c} className={`${s.pill} ${cat === c ? s.pillActive : ''}`} onClick={() => setCat(c)}>
            {c === 'all' ? 'All Posts' : c.charAt(0).toUpperCase() + c.slice(1)}
          </button>
        ))}
      </div>

      {/* Featured */}
      {featured && cat === 'all' && search === '' && (
        <BlogCard post={featured} featured />
      )}

      {/* Grid */}
      {rest.length > 0 && (
        <div className={s.grid}>
          {rest.map(p => <BlogCard key={p.id} post={p} />)}
        </div>
      )}

      {filtered.length === 0 && (
        <div className={s.empty}><i className="bi bi-search" /><p>No posts found.</p></div>
      )}
    </div>
  )
}
