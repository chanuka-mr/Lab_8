import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">⚡ MyApp</div>
      <ul className="footer-social">
        <li><a href="https://www.facebook.com/" target="_blank" rel="noreferrer">📘 Facebook</a></li>
        <li><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">📸 Instagram</a></li>
        <li><a href="https://www.twitter.com/"   target="_blank" rel="noreferrer">🐦 Twitter</a></li>
      </ul>
      <p className="footer-copy">© 2026 MyApp. All rights reserved.</p>
    </footer>
  )
}

export default Footer