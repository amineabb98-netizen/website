import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the Video Prompt Factory team. Questions, feedback, or partnership inquiries welcome.",
};

export default function ContactPage() {
  return (
    <div className="legal-page container">
      <h1>Contact Us</h1>
      <p className="last-updated">We&apos;d love to hear from you.</p>

      <h2>Get in Touch</h2>
      <p>
        Have a question, feedback, or a partnership idea? Reach out and
        we&apos;ll get back to you within 24 hours.
      </p>

      <div style={{
        background: "var(--bg-surface)",
        border: "1px solid var(--border-light)",
        borderRadius: "var(--radius-lg)",
        padding: 32,
        marginTop: 24,
      }}>
        <form style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div>
            <label style={{ display: "block", fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: 6 }}>
              Your Name
            </label>
            <input
              type="text"
              placeholder="John Doe"
              id="contact-name"
              style={{
                width: "100%",
                padding: "12px 16px",
                background: "var(--bg-primary)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-md)",
                color: "var(--text-primary)",
                fontFamily: "var(--font-body)",
                fontSize: "0.95rem",
              }}
            />
          </div>
          <div>
            <label style={{ display: "block", fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: 6 }}>
              Email Address
            </label>
            <input
              type="email"
              placeholder="john@example.com"
              id="contact-email"
              style={{
                width: "100%",
                padding: "12px 16px",
                background: "var(--bg-primary)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-md)",
                color: "var(--text-primary)",
                fontFamily: "var(--font-body)",
                fontSize: "0.95rem",
              }}
            />
          </div>
          <div>
            <label style={{ display: "block", fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: 6 }}>
              Message
            </label>
            <textarea
              rows={5}
              placeholder="Tell us what's on your mind..."
              id="contact-message"
              style={{
                width: "100%",
                padding: "12px 16px",
                background: "var(--bg-primary)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-md)",
                color: "var(--text-primary)",
                fontFamily: "var(--font-body)",
                fontSize: "0.95rem",
                resize: "vertical",
              }}
            />
          </div>
          <button type="submit" className="btn btn-primary btn-lg" style={{ alignSelf: "flex-start" }}>
            Send Message
          </button>
        </form>
      </div>

      <h2>Other Ways to Reach Us</h2>
      <ul>
        <li>📧 Email: <strong>hello@videopromptfactory.com</strong></li>
        <li>🐦 Twitter/X: <strong>@VPFactory</strong></li>
      </ul>
    </div>
  );
}
