// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import Navbar    from './components/Navbar'
import Footer    from './components/Footer'
import Home      from './pages/Home'
import About     from './pages/About'
import Projects  from './pages/Projects'
import Contact   from './pages/Contact'

const Tools = lazy(() => import('./pages/Tools'))
const Blog = lazy(() => import('./pages/Blog'))
const AdminPanel = lazy(() => import('./blog/AdminPanel'))

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          {/* Grain texture overlay for depth */}
          <div className="grain" aria-hidden="true" />
          <Navbar />
          <Suspense fallback={<main className="page-wrapper pb-20"><div className="card mt-10">Loading...</div></main>}>
            <Routes>
              <Route path="/"        element={<Home />} />
              <Route path="/about"   element={<About />} />
              <Route path="/projects"element={<Projects />} />
              <Route path="/tools"   element={<Tools />} />
              <Route path="/blog"    element={<Blog />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/admin"   element={<AdminPanel />} />
            </Routes>
          </Suspense>
          <Footer />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: 'var(--card)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border)',
                fontFamily: 'DM Sans, sans-serif',
              },
            }}
          />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}
