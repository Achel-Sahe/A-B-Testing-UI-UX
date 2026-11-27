import { Leaf } from 'lucide-react'

export function Navbar() {
  return (
    <header className="site-header">
      <div className="nav-inner">
        <a className="brand-lockup" href="#top" aria-label="Beranda Jelajahi Jabar">
          <span className="brand-mark"><Leaf size={15} strokeWidth={1.8} /></span>
          <span className="brand-name">Jelajahi Jabar</span>
        </a>
        <span className="study-badge">A/B Testing</span>
      </div>
    </header>
  )
}
