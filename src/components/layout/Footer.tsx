import { Leaf } from 'lucide-react'

export function Footer() {
  return (
    <footer className="site-footer" id="about">
      <div className="footer-inner">
        <div className="footer-brand">
          <a className="footer-wordmark" href="#top"><Leaf size={14} strokeWidth={1.8} /> Jelajahi Jabar</a>
          <p>Studi preferensi UI/UX buat bandingin konsep tampilan pariwisata Jawa Barat lewat perbandingan dua versi desain.</p>
        </div>
        <p className="copyright">© 2025 Jelajahi Jabar — Lab Preferensi Desain. Hak cipta dilindungi.</p>
      </div>
    </footer>
  )
}
