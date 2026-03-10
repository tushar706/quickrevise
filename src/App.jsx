import { Routes, Route } from 'react-router-dom'
import { ToastProvider } from './components/Toast'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home      from './pages/Home'
import Revision  from './pages/Revision'
import Quiz      from './pages/Quiz'
import Progress  from './pages/Progress'
import PYQ       from './pages/PYQ'
import Blog      from './pages/Blog'
import BlogPost  from './pages/BlogPost'
import Admin     from './pages/Admin'

export default function App() {
  return (
    <ToastProvider>
      <Navbar />
      <main style={{ minHeight: '80vh' }}>
        <Routes>
          <Route path="/"         element={<Home />} />
          <Route path="/revision" element={<Revision />} />
          <Route path="/quiz"     element={<Quiz />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/pyq"      element={<PYQ />} />
          <Route path="/blog"     element={<Blog />} />
          <Route path="/blog/:id" element={<BlogPost />} />
          <Route path="/admin"    element={<Admin />} />
        </Routes>
      </main>
      <Footer />
    </ToastProvider>
  )
}
