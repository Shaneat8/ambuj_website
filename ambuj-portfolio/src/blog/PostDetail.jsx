import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import { addDoc, collection, doc, getDocs, increment, orderBy, query, serverTimestamp, updateDoc } from 'firebase/firestore'
import toast from 'react-hot-toast'
import { db } from '../firebase'
import { hasTrackedOnce, trackInsight } from '../lib/insights'

export default function PostDetail({ post, onBack }) {
  const [comments, setComments] = useState([])
  const [commentForm, setCommentForm] = useState({ name: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [liked, setLiked] = useState(() => localStorage.getItem(`ambuj-liked-${post.id}`) === '1')
  const [likeCount, setLikeCount] = useState(post.likes || 0)
  const date = post.createdAt?.toDate?.()
  const dateStr = date
    ? date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    : ''

 useEffect(() => {
    if (!hasTrackedOnce(`blog-view-${post.id}`)) {
      trackInsight('blog_view', post.slug || post.id, post.title)
    }

    const loadComments = async () => {
      try {
        const commentsQuery = query(collection(db, 'posts', post.id, 'comments'), orderBy('createdAt', 'desc'))
        const snap = await getDocs(commentsQuery)
        setComments(snap.docs.map(docSnap => ({ id: docSnap.id, ...docSnap.data() })))
      } catch (error) {
        console.warn('Could not load comments:', error)
      }
    }

    loadComments()
  }, [post.id, post.slug, post.title])

  const likePost = async () => {
    if (liked) return

    setLiked(true)
    setLikeCount(count => count + 1)
    localStorage.setItem(`ambuj-liked-${post.id}`, '1')

    try {
      await updateDoc(doc(db, 'posts', post.id), { likes: increment(1) })
      await trackInsight('blog_like', post.slug || post.id, post.title)
    } catch {
      toast.error('Could not save like')
    }
  }

  const submitComment = async (event) => {
    event.preventDefault()
    const name = commentForm.name.trim().slice(0, 40)
    const message = commentForm.message.trim().slice(0, 600)

    if (!name || !message) {
      toast.error('Name and comment required')
      return
    }

    setSubmitting(true)
    try {
      const payload = {
        name,
        message,
        status: 'visible',
        createdAt: serverTimestamp(),
      }
      const commentRef = await addDoc(collection(db, 'posts', post.id, 'comments'), payload)
      await updateDoc(doc(db, 'posts', post.id), { commentsCount: increment(1) })
      await trackInsight('blog_comment', post.slug || post.id, post.title)
      setComments(current => [{ id: commentRef.id, ...payload, createdAt: new Date() }, ...current])
      setCommentForm({ name: '', message: '' })
      toast.success('Comment added')
    } catch {
      toast.error('Could not add comment')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <button
        onClick={onBack}
        className="font-body text-sm mb-8 transition-colors hover:text-brand-orange"
        style={{ color: 'var(--text-muted)' }}
      >
        &lt;- Back to posts
      </button>

      <article>
        <header className="mb-8 pb-8" style={{ borderBottom: '1px solid var(--border)' }}>
          <h1 className="font-display font-extrabold text-3xl md:text-4xl leading-tight mb-3" style={{ color: 'var(--text-primary)' }}>
            {post.title}
          </h1>
         <div className="flex flex-wrap items-center gap-3">
            <p className="font-body text-sm" style={{ color: 'var(--text-muted)' }}>{dateStr}</p>
            <button onClick={likePost} className={`like-button ${liked ? 'like-button-active' : ''}`}>
              {liked ? 'Liked' : 'Like'} · {likeCount}
            </button>
          </div>
          </header>

        <div className="prose-ambuj font-body leading-relaxed space-y-4" style={{ color: 'var(--text-secondary)' }}>
          <ReactMarkdown
            components={{
              h1: ({ children }) => <h1 className="font-display font-bold text-2xl mt-8 mb-3" style={{ color: 'var(--text-primary)' }}>{children}</h1>,
              h2: ({ children }) => <h2 className="font-display font-bold text-xl mt-6 mb-2" style={{ color: 'var(--text-primary)' }}>{children}</h2>,
              h3: ({ children }) => <h3 className="font-display font-semibold text-lg mt-4 mb-2" style={{ color: 'var(--text-primary)' }}>{children}</h3>,
              p: ({ children }) => <p className="leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>{children}</p>,
              strong: ({ children }) => <strong className="font-semibold" style={{ color: 'var(--text-primary)' }}>{children}</strong>,
              em: ({ children }) => <em className="text-brand-yellow">{children}</em>,
              code: ({ children }) => (
                <code className="rounded px-1.5 py-0.5 text-brand-orange font-mono text-sm" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                  {children}
                </code>
              ),
              pre: ({ children }) => (
                <pre className="rounded-xl p-4 overflow-x-auto text-sm font-mono my-4" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                  {children}
                </pre>
              ),
              ul: ({ children }) => <ul className="list-disc list-inside space-y-1 mb-4">{children}</ul>,
              ol: ({ children }) => <ol className="list-decimal list-inside space-y-1 mb-4">{children}</ol>,
              li: ({ children }) => <li style={{ color: 'var(--text-secondary)' }}>{children}</li>,
              blockquote: ({ children }) => (
                <blockquote className="pl-4 italic my-4" style={{ borderLeft: '4px solid var(--accent)', color: 'var(--text-secondary)' }}>
                  {children}
                </blockquote>
              ),
              a: ({ href, children }) => (
                <a href={href} target="_blank" rel="noreferrer" className="text-brand-orange hover:underline">
                  {children}
                </a>
              ),
              hr: () => <hr className="my-8" style={{ borderColor: 'var(--border)' }} />,
            }}
          >
            {post.body}
          </ReactMarkdown>
        </div>
      </article>

      
      <section className="mt-14">
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <p className="eyebrow mb-1">Comments</p>
            <h2 className="subsection-title mb-0">Join the thread</h2>
          </div>
          <span className="text-sm font-body" style={{ color: 'var(--text-muted)' }}>{comments.length} visible</span>
        </div>

        <form onSubmit={submitComment} className="card space-y-3 mb-6">
          <div className="grid sm:grid-cols-[12rem_1fr] gap-3">
            <input
              type="text"
              placeholder="Your name"
              value={commentForm.name}
              onChange={event => setCommentForm({ ...commentForm, name: event.target.value })}
              maxLength={40}
              className="input-field"
            />
            <input
              type="text"
              placeholder="Add a thoughtful comment..."
              value={commentForm.message}
              onChange={event => setCommentForm({ ...commentForm, message: event.target.value })}
              maxLength={600}
              className="input-field"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-body" style={{ color: 'var(--text-muted)' }}>
              No account needed. Comments are public and can be removed by the admin.
            </p>
            <button type="submit" disabled={submitting} className="btn-primary min-h-0 py-2">
              {submitting ? 'Posting...' : 'Post comment'}
            </button>
          </div>
        </form>

        <div className="space-y-3">
          {comments.length === 0 ? (
            <div className="card border-dashed">
              <p className="font-body text-sm" style={{ color: 'var(--text-muted)' }}>No comments yet. Be first.</p>
            </div>
          ) : (
            comments.map(comment => (
              <article key={comment.id} className="comment-card">
                <div className="tool-badge">{comment.name?.slice(0, 2).toUpperCase() || '??'}</div>
                <div>
                  <p className="font-display font-semibold" style={{ color: 'var(--text-primary)' }}>{comment.name}</p>
                  <p className="font-body text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>{comment.message}</p>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  )
}
