import './NavBar.css'

function NavBar() {
  return (
    <nav className="navbar">
      <span className="navbar-brand">⚡ MyApp</span>
      <ul className="navbar-links">
        <li><a href="#" className="active">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </nav>
  )
}

export default NavBar