import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>⚡ Video Prompt Factory</h3>
            <p>
              The fastest way to reverse-engineer any AI video into
              copy-paste prompts. Built by creators, for creators.
            </p>
          </div>
          <div className="footer-col">
            <h4>Product</h4>
            <ul>
              <li><Link href="/analyze">Analyze Video</Link></li>
              <li><Link href="/#features">Features</Link></li>
              <li><Link href="/#pricing">Pricing</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Resources</h4>
            <ul>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/blog/7-part-formula">Prompt Guide</Link></li>
              <li><Link href="/blog/style-locking-keywords">Style Locking</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Legal</h4>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/privacy">Privacy Policy</Link></li>
              <li><Link href="/terms">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Video Prompt Factory. All rights reserved.</span>
          <span>Built with ❤️ for AI creators</span>
        </div>
      </div>
    </footer>
  );
}
