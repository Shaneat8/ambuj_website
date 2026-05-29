import { useEffect, useState } from 'react'
import {
  collection,
  collectionGroup,
  addDoc,
  serverTimestamp,
  getDocs,
  orderBy,
  query,
  deleteDoc,
  doc,
} from 'firebase/firestore'
import ReactMarkdown from 'react-markdown'
import toast from 'react-hot-toast'
import { db } from '../firebase'
import { useAuth } from '../context/AuthContext'
import { adminEmail, isAdminUser } from '../config/admin'

function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [resetting, setResetting] = useState(false)
  const { login, resetPassword } = useAuth()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    try {
      await login(email, password)
      toast.success('Welcome back')
    } catch {
      toast.error('Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  const handlePasswordReset = async () => {
    const trimmedEmail = email.trim()

    if (!trimmedEmail) {
      toast.error('Enter your admin email first')
      return
    }

    setResetting(true)
    try {
      await resetPassword(trimmedEmail)
      toast.success('Password reset email sent')
    } catch {
      toast.error('Could not send reset email')
    } finally {
      setResetting(false)
    }
  }

  return (
    <main className="page-wrapper pb-20 flex items-center justify-center min-h-screen">
      <div className="admin-login">
        <div>
          <p className="eyebrow mb-2">Private space</p>
          <h1 className="font-display font-extrabold text-3xl mb-2" style={{ color: 'var(--text-primary)' }}>Admin Studio</h1>
          <p className="font-body text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
            Secure writing, comment moderation, and privacy-safe portfolio insights.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Admin email"
            value={email}
            onChange={event => setEmail(event.target.value)}
            required
            className="input-field"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={event => setPassword(event.target.value)}
            required
            className="input-field"
          />
          <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
            {loading ? 'Checking...' : 'Enter admin'}
          </button>
        </form>
        <button
          type="button"
          onClick={handlePasswordReset}
          disabled={resetting}
          className="admin-text-button"
        >
          {resetting ? 'Sending reset link...' : 'Forgot password? Send reset link'}
        </button>
        <p className="text-xs font-body" style={{ color: 'var(--text-muted)' }}>
          Client checks are a convenience layer. Firestore rules should enforce the same admin email.
        </p>
      </div>
    </main>
  )
}

function AccessDenied({ email, onLogout }) {
  return (
    <main className="page-wrapper pb-20 flex items-center justify-center min-h-screen">
      <div className="card max-w-md">
        <p className="eyebrow">Access blocked</p>
        <h1 className="font-display font-extrabold text-2xl mb-3" style={{ color: 'var(--text-primary)' }}>
          This account is not allowed.
        </h1>
        <p className="font-body text-sm mb-5" style={{ color: 'var(--text-secondary)' }}>
          Signed in as {email}. Admin access is restricted to {adminEmail}.
        </p>
        <button onClick={onLogout} className="btn-outline">Sign out</button>
      </div>
    </main>
  )
}

const tabs = [
  { id: 'insights', label: 'Insights' },
  { id: 'write', label: 'Write' },
  { id: 'manage', label: 'Posts' },
  { id: 'comments', label: 'Comments' },
  { id: 'security', label: 'Security' },
]

const insightLabels = {
  blog_view: 'Blog views',
  blog_like: 'Likes',
  blog_comment: 'Comments',
  project_click: 'Project clicks',
  tool_open: 'Tools opened',
  tool_action: 'Tool actions',
}

export default function AdminPanel() {
  const { user, logout } = useAuth()
  const [tab, setTab] = useState('insights')
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [preview, setPreview] = useState(false)
  const [publishing, setPublishing] = useState(false)
  const [posts, setPosts] = useState([])
  const [comments, setComments] = useState([])
  const [insights, setInsights] = useState([])
  const [loading, setLoading] = useState(false)

  const publish = async () => {
    if (!title.trim() || !body.trim()) {
      toast.error('Title and body required')
      return
    }

    setPublishing(true)
    try {
      await addDoc(collection(db, 'posts'), {
        title: title.trim(),
        body: body.trim(),
        createdAt: serverTimestamp(),
        slug: title.trim().toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
        likes: 0,
        commentsCount: 0,
      })
      toast.success('Post published')
      setTitle('')
      setBody('')
    } catch {
      toast.error('Failed to publish')
    } finally {
      setPublishing(false)
    }
  }

  const loadPosts = async () => {
    setLoading(true)
    try {
      const postsQuery = query(collection(db, 'posts'), orderBy('createdAt', 'desc'))
      const snap = await getDocs(postsQuery)
      setPosts(snap.docs.map(docSnap => ({ id: docSnap.id, ...docSnap.data() })))
    } catch {
      toast.error('Could not load posts')
    } finally {
      setLoading(false)
    }
  }

  const loadComments = async () => {
    setLoading(true)
    try {
      const commentsQuery = query(collectionGroup(db, 'comments'), orderBy('createdAt', 'desc'))
      const snap = await getDocs(commentsQuery)
      setComments(snap.docs.map(docSnap => {
        const postRef = docSnap.ref.parent.parent
        return { id: docSnap.id, postId: postRef?.id, ref: docSnap.ref, ...docSnap.data() }
      }))
    } catch {
      toast.error('Could not load comments')
    } finally {
      setLoading(false)
    }
  }

  const loadInsights = async () => {
    setLoading(true)
    try {
      const insightsQuery = query(collection(db, 'analytics'), orderBy('count', 'desc'))
      const snap = await getDocs(insightsQuery)
      setInsights(snap.docs.map(docSnap => ({ id: docSnap.id, ...docSnap.data() })))
    } catch {
      toast.error('Could not load insights')
    } finally {
      setLoading(false)
    }
  }

  const switchTab = (nextTab) => {
    setTab(nextTab)
    if (nextTab === 'manage') loadPosts()
    if (nextTab === 'comments') loadComments()
    if (nextTab === 'insights') loadInsights()
  }

  const deletePost = async (id) => {
    if (!confirm('Delete this post?')) return
    await deleteDoc(doc(db, 'posts', id))
    setPosts(currentPosts => currentPosts.filter(post => post.id !== id))
    toast.success('Deleted')
  }

  const deleteComment = async (comment) => {
    if (!confirm('Delete this comment?')) return
    await deleteDoc(comment.ref)
    setComments(currentComments => currentComments.filter(item => item.id !== comment.id))
    toast.success('Comment removed')
  }

  const totals = insights.reduce((acc, item) => {
    acc[item.type] = (acc[item.type] || 0) + (item.count || 0)
    return acc
  }, {})

  useEffect(() => {
    if (isAdminUser(user)) loadInsights()
  }, [user])

  if (!user) return <LoginForm />
  if (!isAdminUser(user)) return <AccessDenied email={user.email} onLogout={logout} />

  return (
    <main className="page-wrapper pb-20 admin-page">
      <div className="pt-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <p className="eyebrow mb-1">Admin Studio</p>
            <h1 className="font-display font-extrabold text-4xl" style={{ color: 'var(--text-primary)' }}>
              Content cockpit.
            </h1>
            <p className="font-body text-sm mt-2" style={{ color: 'var(--text-secondary)' }}>
              Logged in as {user.email}. Tracking only aggregate blog/tool/project usage.
            </p>
          </div>
          <button onClick={logout} className="btn-outline min-h-0 py-2">Logout</button>
        </div>

        <div className="admin-tabs mb-8">
          {tabs.map(item => (
            <button
              key={item.id}
              onClick={() => switchTab(item.id)}
              className={`segment ${tab === item.id ? 'segment-active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === 'insights' && (
          <section className="space-y-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {['blog_view', 'blog_like', 'blog_comment', 'tool_open'].map(type => (
                <div key={type} className="insight-tile">
                  <p className="field-label">{insightLabels[type]}</p>
                  <p className="font-display font-extrabold text-3xl" style={{ color: 'var(--text-primary)' }}>
                    {totals[type] || 0}
                  </p>
                </div>
              ))}
            </div>

            <div className="card">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <h2 className="subsection-title mb-0">Usage stream</h2>
                <button onClick={loadInsights} className="btn-outline min-h-0 py-2">Refresh</button>
              </div>
              {loading ? (
                <p className="font-body text-sm" style={{ color: 'var(--text-muted)' }}>Loading insights...</p>
              ) : insights.length === 0 ? (
                <p className="font-body text-sm" style={{ color: 'var(--text-muted)' }}>No insights yet.</p>
              ) : (
                <div className="space-y-3">
                  {insights.map(item => (
                    <div key={item.id} className="admin-row">
                      <div>
                        <p className="font-display font-semibold" style={{ color: 'var(--text-primary)' }}>{item.label}</p>
                        <p className="text-xs font-body" style={{ color: 'var(--text-muted)' }}>{insightLabels[item.type] || item.type}</p>
                      </div>
                      <span className="font-display font-bold text-brand-orange">{item.count || 0}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {tab === 'write' && (
          <section className="space-y-4">
            <input
              type="text"
              placeholder="Post title..."
              value={title}
              onChange={event => setTitle(event.target.value)}
              className="input-field font-display font-bold text-2xl"
            />

            <div className="flex flex-wrap gap-2 items-center">
              {['Write', 'Preview'].map((mode, index) => (
                <button
                  key={mode}
                  onClick={() => setPreview(index === 1)}
                  className={`segment ${preview === (index === 1) ? 'segment-active' : ''}`}
                >
                  {mode}
                </button>
              ))}
              <span className="sm:ml-auto text-xs font-body" style={{ color: 'var(--text-muted)' }}>Markdown supported</span>
            </div>

            {preview ? (
              <div className="card min-h-64">
                {body ? <ReactMarkdown>{body}</ReactMarkdown> : <p style={{ color: 'var(--text-muted)' }}>Nothing to preview yet...</p>}
              </div>
            ) : (
              <textarea
                placeholder={`Write your post in Markdown...\n\n# Heading\n\nParagraph text here.`}
                value={body}
                onChange={event => setBody(event.target.value)}
                rows={18}
                className="input-field font-mono resize-y leading-relaxed"
              />
            )}

            <button onClick={publish} disabled={publishing} className="btn-primary">
              {publishing ? 'Publishing...' : 'Publish Post'}
            </button>
          </section>
        )}

        {tab === 'manage' && (
          <section className="card">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <h2 className="subsection-title mb-0">Posts</h2>
              <button onClick={loadPosts} className="btn-outline min-h-0 py-2">Refresh</button>
            </div>
            {loading ? (
              <p className="font-body text-sm" style={{ color: 'var(--text-muted)' }}>Loading posts...</p>
            ) : posts.length === 0 ? (
              <p className="font-body text-sm" style={{ color: 'var(--text-muted)' }}>No posts yet.</p>
            ) : (
              <div className="space-y-3">
                {posts.map(post => (
                  <div key={post.id} className="admin-row">
                    <div className="min-w-0">
                      <p className="font-display font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{post.title}</p>
                      <p className="text-xs font-body" style={{ color: 'var(--text-muted)' }}>
                        {post.likes || 0} likes · {post.commentsCount || 0} comments
                      </p>
                    </div>
                    <button onClick={() => deletePost(post.id)} className="admin-danger">Delete</button>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {tab === 'comments' && (
          <section className="card">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <h2 className="subsection-title mb-0">Comment Moderation</h2>
              <button onClick={loadComments} className="btn-outline min-h-0 py-2">Refresh</button>
            </div>
            {loading ? (
              <p className="font-body text-sm" style={{ color: 'var(--text-muted)' }}>Loading comments...</p>
            ) : comments.length === 0 ? (
              <p className="font-body text-sm" style={{ color: 'var(--text-muted)' }}>No comments yet.</p>
            ) : (
              <div className="space-y-3">
                {comments.map(comment => (
                  <div key={`${comment.postId}-${comment.id}`} className="admin-row items-start">
                    <div>
                      <p className="font-display font-semibold" style={{ color: 'var(--text-primary)' }}>{comment.name}</p>
                      <p className="font-body text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>{comment.message}</p>
                      <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>Post id: {comment.postId}</p>
                    </div>
                    <button onClick={() => deleteComment(comment)} className="admin-danger">Remove</button>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {tab === 'security' && (
          <section className="grid lg:grid-cols-[1fr_0.9fr] gap-5">
            <div className="card">
              <h2 className="subsection-title">What is more secure now</h2>
              <ul className="admin-checklist">
                <li>Admin UI is hidden behind Firebase auth and an email allowlist.</li>
                <li>Comments are length-limited and rendered as text, not raw HTML.</li>
                <li>Insights store only aggregate counters for blogs, projects, and tools.</li>
                <li>No visitor name, IP address, device data, or user agent is tracked.</li>
              </ul>
            </div>
            <div className="card">
              <h2 className="subsection-title">Important Firebase rule</h2>
              <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Real security must be enforced in Firebase Security Rules. I added a starter
                `firestore.rules` file in the project so deploy rules can lock admin writes to
                {` ${adminEmail}`}.
              </p>
            </div>
          </section>
        )}
      </div>
    </main>
  )
}
