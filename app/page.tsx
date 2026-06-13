import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-badge animate-fade-up">
            🎬 Powered by Gemini 3.5 Flash
          </div>
          <h1 className="animate-fade-up animate-delay-1">
            <span className="gradient-text">Shazam</span> for AI Videos
          </h1>
          <p className="hero-subtitle animate-fade-up animate-delay-2">
            Paste any TikTok or YouTube URL and get scene-by-scene prompts in
            10 seconds. Ready to copy into AutoFlow, Flow Omni, Veo &amp; more.
          </p>
          <div className="hero-input-wrap animate-fade-up animate-delay-3">
            <input
              type="url"
              placeholder="Paste a video URL — TikTok, YouTube, Instagram..."
              id="hero-url-input"
            />
            <Link href="/analyze" className="btn btn-primary btn-lg">
              ▶ Analyze
            </Link>
          </div>
          <div className="hero-platforms animate-fade-up animate-delay-3">
            <span>📱 TikTok</span>
            <span>▶️ YouTube</span>
            <span>📸 Instagram</span>
            <span>🐦 X / Twitter</span>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="section" id="how-it-works">
        <div className="container">
          <div className="section-header">
            <p className="section-label">How It Works</p>
            <h2 className="section-title">Three Steps. Ten Seconds.</h2>
            <p className="section-subtitle">
              No sign-up required for your first analysis. Just paste and go.
            </p>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Paste a URL</h3>
              <p>
                Drop any video link from TikTok, YouTube, Instagram, or 1000+
                supported sites. We handle the rest.
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h3>AI Analyzes Every Scene</h3>
              <p>
                Gemini 3.5 Flash watches the video and breaks it down —
                camera angles, characters, dialogue, lighting, style.
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Copy Your Prompts</h3>
              <p>
                Get perfectly formatted prompts ready for AutoFlow, Flow Omni,
                Veo, Sora, or Kling. One-click copy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES BENTO ===== */}
      <section className="section" id="features">
        <div className="container">
          <div className="section-header">
            <p className="section-label">Features</p>
            <h2 className="section-title">Everything You Need to Recreate Any AI Video</h2>
          </div>
          <div className="bento-grid">
            <div className="bento-card span-2">
              <div className="bento-icon">🎬</div>
              <h3>Scene-by-Scene Breakdown</h3>
              <p>
                Every scene gets its own card with camera direction, character
                descriptions, action, dialogue, environment, and lighting —
                exactly what AI video models need.
              </p>
            </div>
            <div className="bento-card">
              <div className="bento-icon">🗣️</div>
              <h3>Dialogue Extraction</h3>
              <p>
                Captures exact spoken words with emotional delivery tags for
                accurate lip-sync in your AI generations.
              </p>
            </div>
            <div className="bento-card">
              <div className="bento-icon">📋</div>
              <h3>AutoFlow Export</h3>
              <p>
                One-click export in AutoFlow batch format. Paste directly
                into your pipeline — no reformatting needed.
              </p>
            </div>
            <div className="bento-card span-2">
              <div className="bento-icon">📖</div>
              <h3>Production Bible Generator</h3>
              <p>
                Auto-generates a complete production document with cast list,
                scene breakdown, dialogue script, and rendering notes. Your
                entire project documented in one click.
              </p>
            </div>
            <div className="bento-card">
              <div className="bento-icon">🎨</div>
              <h3>Character Sheet Extraction</h3>
              <p>
                Pulls out detailed character descriptions that stay consistent
                across every scene — reusable for your own projects.
              </p>
            </div>
            <div className="bento-card">
              <div className="bento-icon">🔒</div>
              <h3>Style-Locking Keywords</h3>
              <p>
                Built-in rendering constraints that prevent AI style drift.
                Your Pixar stays Pixar, your anime stays anime.
              </p>
            </div>
            <div className="bento-card">
              <div className="bento-icon">🎯</div>
              <h3>Multi-Model Support</h3>
              <p>
                Export prompts optimized for Flow Omni, Veo 3.1, Sora, Kling,
                or Runway — each formatted for that specific model.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== DEMO PREVIEW ===== */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <p className="section-label">See It In Action</p>
            <h2 className="section-title">From Video to Prompt in Seconds</h2>
          </div>
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            <div className="scene-card">
              <div className="scene-card-header">
                <span className="scene-badge">🎬 Scene 3 — 00:12–00:17</span>
                <button className="copy-btn">📋 Copy Prompt</button>
              </div>
              <div className="scene-meta">
                <div className="scene-meta-item">
                  <span className="scene-meta-label">Camera</span>
                  <span className="scene-meta-value">Wide chaotic shot, camera pulling back</span>
                </div>
                <div className="scene-meta-item">
                  <span className="scene-meta-label">Character</span>
                  <span className="scene-meta-value">Silver robot referee, brushed-metal body</span>
                </div>
                <div className="scene-meta-item">
                  <span className="scene-meta-label">Action</span>
                  <span className="scene-meta-value">Robot spins wildly shooting red cards</span>
                </div>
                <div className="scene-meta-item">
                  <span className="scene-meta-label">Dialogue</span>
                  <span className="scene-meta-value">&quot;EVERYBODY GETS A RED CARD!&quot;</span>
                </div>
              </div>
              <div className="prompt-display">
                <div className="prompt-header">
                  <span>Flow Omni — Ready to paste</span>
                  <button className="copy-btn">Copy</button>
                </div>
                <div className="prompt-body">{`Wide chaotic shot on the football pitch, camera pulling back to reveal the full scale of chaos. The silver humanoid robot referee, brushed-metal body crackling with sparks, visor flashing rapidly between red and yellow, spins wildly in the center circle with both mechanical arms extended shooting dozens of red cards in every direction. The robot announces in rapid-fire mechanical voice "RED CARD. RED CARD. EVERYBODY IN THIS BITCH GETS A RED CARD." 3D animation, Pixar-Dreamworks render quality, subsurface scattering on skin, Octane render aesthetic. NOT photorealistic, NOT realistic skin. 5 seconds.`}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PRICING ===== */}
      <section className="section" id="pricing">
        <div className="container">
          <div className="section-header">
            <p className="section-label">Pricing</p>
            <h2 className="section-title">Start Free, Scale When Ready</h2>
            <p className="section-subtitle">
              No credit card required. Analyze 5 videos per day for free.
            </p>
          </div>
          <div className="pricing-grid">
            {/* Free */}
            <div className="pricing-card">
              <p className="pricing-tier">Free</p>
              <p className="pricing-price">$0</p>
              <p className="pricing-desc">Perfect for trying things out</p>
              <ul className="pricing-features">
                <li>5 videos per day</li>
                <li>Basic scene breakdown</li>
                <li>AutoFlow export</li>
                <li>Copy-paste prompts</li>
              </ul>
              <Link href="/analyze" className="btn btn-secondary" style={{ width: "100%", justifyContent: "center" }}>
                Get Started
              </Link>
            </div>
            {/* Creator */}
            <div className="pricing-card featured">
              <p className="pricing-tier">Creator</p>
              <p className="pricing-price">$9.99<span>/mo</span></p>
              <p className="pricing-desc">For serious content creators</p>
              <ul className="pricing-features">
                <li>100 videos per day</li>
                <li>All export formats</li>
                <li>Production Bible generator</li>
                <li>Character sheet extraction</li>
                <li>Analysis history</li>
                <li>Priority processing</li>
              </ul>
              <Link href="/analyze" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                Start Creating
              </Link>
            </div>
            {/* Pro */}
            <div className="pricing-card">
              <p className="pricing-tier">Pro</p>
              <p className="pricing-price">$29.99<span>/mo</span></p>
              <p className="pricing-desc">For agencies &amp; power users</p>
              <ul className="pricing-features">
                <li>Unlimited videos</li>
                <li>Batch processing</li>
                <li>API access</li>
                <li>Deep analysis mode</li>
                <li>Custom templates</li>
                <li>Dedicated support</li>
              </ul>
              <Link href="/contact" className="btn btn-secondary" style={{ width: "100%", justifyContent: "center" }}>
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="section" style={{ textAlign: "center" }}>
        <div className="container">
          <h2 className="section-title">Ready to Reverse-Engineer Any AI Video?</h2>
          <p className="section-subtitle" style={{ marginBottom: 32 }}>
            Join thousands of creators who use Video Prompt Factory to
            study, learn, and recreate viral AI content.
          </p>
          <Link href="/analyze" className="btn btn-primary btn-lg">
            ▶ Try It Free — No Sign Up
          </Link>
        </div>
      </section>
    </>
  );
}
