import { useEffect, useState } from 'react'
import { collection, getDocs, orderBy, query } from 'firebase/firestore'
import { db } from '../firebase'

const accentClasses = ['bg-brand-orange', 'bg-brand-yellow', 'bg-brand-green', 'bg-brand-blue', 'bg-brand-pink']

export default function PostList({ onSelect }) {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'))
        const snap = await getDocs(q)
        setPosts(snap.docs.map(docSnap => ({ id: docSnap.id, ...docSnap.data() })))
      } catch (error) {
        console.error('Error fetching posts:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-6 h-6 border-2 border-brand-orange border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (posts.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="font-body" style={{ color: 'var(--text-muted)' }}>No posts yet. Check back soon.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {posts.map((post, index) => {
        const date = post.createdAt?.toDate?.()
        const dateStr = date ? date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : ''
        const preview = `${post.body?.replace(/[#*`]/g, '').slice(0, 120) ?? ''}...`
        const accent = accentClasses[index % accentClasses.length]

        return (
          <button
            key={post.id}
            onClick={() => onSelect(post)}
            className="w-full text-left card hover:border-brand-orange/40 group"
          >
            <div className="flex items-start gap-4">
              <div className={`w-1.5 h-12 rounded-full ${accent} shrink-0 mt-1`} />
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-bold group-hover:text-brand-orange transition-colors truncate" style={{ color: 'var(--text-primary)' }}>
                  {post.title}
                </h3>
                <p className="text-xs font-body mt-0.5" style={{ color: 'var(--text-muted)' }}>{dateStr}</p>
                <p className="font-body text-sm mt-2 line-clamp-2" style={{ color: 'var(--text-secondary)' }}>{preview}</p>
              </div>
              <span className="group-hover:text-brand-orange transition-colors shrink-0 mt-1" style={{ color: 'var(--text-muted)' }}>-&gt;</span>
            </div>
          </button>
        )
      })}
    </div>
  )
}
