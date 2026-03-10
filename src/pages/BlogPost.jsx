import { useParams, Link, useNavigate } from 'react-router-dom'
import { BLOG_POSTS } from '../data'
import s from './BlogPost.module.css'

export default function BlogPost() {
  const { id }  = useParams()
  const nav     = useNavigate()
  const post    = BLOG_POSTS.find(p => p.id === Number(id))
  const related = BLOG_POSTS.filter(p => p.id !== Number(id) && p.category === post?.category).slice(0, 3)

  if (!post) return (
    <div className={`wrap enter ${s.notFound}`}>
      <i className="bi bi-file-x" />
      <h2>Post not found</h2>
      <Link to="/blog" className="btn btn-blue">← Back to Blog</Link>
    </div>
  )

  return (
    <div className={`wrap enter ${s.wrap}`}>
      <div className="bc">
        <Link to="/">Home</Link> <span>›</span>
        <Link to="/blog">Blog</Link> <span>›</span>
        <span className="bc-cur">{post.title.slice(0, 35)}…</span>
      </div>

      <div className={s.inner}>
        {/* Header */}
        <div className={s.postHeader}>
          <div className={s.cat}><i className="bi bi-tag" /> {post.categoryLabel}</div>
          <h1 className={s.title}>{post.title}</h1>
          <div className={s.meta}>
            <span className={s.authorRow}>
              <span className={s.avatar} style={{ background: post.authorColor }}>{post.authorInitials}</span>
              <span><strong>{post.author}</strong> · {post.role}</span>
            </span>
            <span>·</span>
            <span>{post.date}</span>
            <span>·</span>
            <span className={s.rt}>{post.readTime}</span>
          </div>
        </div>

        {/* Cover */}
        <div className={s.cover}>{post.emoji}</div>

        {/* Tags */}
        <div className={s.tags}>{post.tags.map(t => <span key={t} className="chip">{t}</span>)}</div>

        {/* Body */}
        <div className={s.body} dangerouslySetInnerHTML={{ __html: post.content }} />

        {/* Related */}
        {related.length > 0 && (
          <div className={s.related}>
            <div className={s.relatedTitle}>More Posts</div>
            <div className={s.relatedGrid}>
              {related.map(p => (
                <div key={p.id} className={s.relCard} onClick={() => { nav(`/blog/${p.id}`); window.scrollTo(0,0) }}>
                  <div className={s.relCover}>{p.emoji}</div>
                  <div className={s.relBody}>
                    <div className={s.cat}><i className="bi bi-tag" /> {p.categoryLabel}</div>
                    <div className={s.relTitle}>{p.title}</div>
                    <div className={s.relMeta}>{p.date} · {p.readTime}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
