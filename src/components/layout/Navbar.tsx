import { CircleUserRound, Leaf } from 'lucide-react'

export function Navbar() {
  return (
    <header className="site-header">
      <div className="nav-inner">
        <a className="brand-lockup" href="#top" aria-label="Beranda Jelajahi Jabar">
          <span className="brand-mark"><Leaf size={15} strokeWidth={1.8} /></span>
          <span className="brand-name">Jelajahi Jabar</span>
          <span className="study-badge">Uji A/B</span>
        </a>
        <nav className="top-nav" aria-label="Navigasi utama">
          <a className="nav-active" href="#design-lab" aria-current="page">Lab Desain</a>
          <a className="nav-about" href="#about">Tentang</a>
          <span className="profile-mark" aria-label="Profil tamu"><CircleUserRound size={19} strokeWidth={1.8} /></span>
        </nav>
      </div>
    </header>
  )
}
