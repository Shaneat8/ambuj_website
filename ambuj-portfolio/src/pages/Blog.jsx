// src/pages/Blog.jsx
import { useState } from 'react'
import PostList   from '../blog/PostList'
import PostDetail from '../blog/PostDetail'

export default function Blog() {
  const [selected, setSelected] = useState(null)

  return (
    <main className="page-wrapper pb-20">
      <div className="pt-10">
        {!selected ? (
          <>
            <p className="eyebrow">Writing</p>
            <h1 className="section-title mb-2">
              Thoughts & <span className="text-brand-yellow">Ideas.</span>
            </h1>
            <p className="font-body text-lg mb-10 max-w-xl leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              I write about data science, web development, and things I learn along the way.
            </p>
            <PostList onSelect={setSelected} />
          </>
        ) : (
          <PostDetail post={selected} onBack={() => setSelected(null)} />
        )}
      </div>
    </main>
  )
}
