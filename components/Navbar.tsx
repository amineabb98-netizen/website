import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar" id="navbar">
      <div className="container">
        <Link href="/" className="navbar-logo">
          <span className="logo-icon">⚡</span>
          Video Prompt Factory
        </Link>
        <ul className="navbar-links">
          <li><Link href="/projects">Projects</Link></li>
          <li><Link href="/#features">Features</Link></li>
          <li><Link href="/blog">Blog</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/analyze" className="btn btn-primary">Try Free</Link></li>
        </ul>
        <button className="navbar-menu-btn" aria-label="Menu">☰</button>
      </div>
    </nav>
  );
}
