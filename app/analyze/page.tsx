import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Analyze Video",
  description: "Paste any video URL to reverse-engineer its AI prompts. Supports TikTok, YouTube, Instagram and 1000+ sites.",
};

export default function AnalyzePage() {
  return (
    <>
      <section className="analyze-hero">
        <div className="container">
          <p className="section-label">Analyze</p>
          <h1 className="section-title" style={{ marginBottom: 16 }}>
            Paste a Video, Get the Prompts
          </h1>
          <p className="section-subtitle" style={{ margin: "0 auto 40px" }}>
            We&apos;ll download, analyze, and break it down scene-by-scene.
          </p>

          <div className="analyze-input-container">
            <div className="analyze-input-wrap">
              <input
                type="url"
                placeholder="https://www.tiktok.com/@user/video/..."
                id="analyze-url-input"
              />
              <button className="btn btn-primary btn-lg" id="analyze-btn">
                ▶ Analyze
              </button>
            </div>

            <div style={{ margin: "16px auto", color: "var(--text-muted)", fontSize: "0.85rem" }}>
              — or —
            </div>

            <div className="upload-zone" id="upload-zone">
              <div className="upload-zone-icon">📁</div>
              <p>Drag &amp; drop a video file here, or click to browse</p>
              <p style={{ fontSize: "0.75rem", marginTop: 8, color: "var(--text-muted)" }}>
                MP4, MOV, WebM — up to 100MB
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mock Results Preview */}
      <section className="results-section" id="results">
        <div className="container">
          <div className="results-header">
            <div>
              <h2 style={{ fontSize: "1.5rem", marginBottom: 4 }}>Analysis Results</h2>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                12 scenes detected — 65 seconds total
              </p>
            </div>
            <div className="results-actions">
              <button className="btn btn-secondary">📋 Copy All (AutoFlow)</button>
              <button className="btn btn-secondary">📖 Production Bible</button>
              <button className="btn btn-primary">⬇️ Export</button>
            </div>
          </div>

          <div className="scene-list">
            {/* Scene 1 */}
            <div className="scene-card">
              <div className="scene-card-header">
                <span className="scene-badge">🎬 Scene 1 — 00:00–00:05</span>
                <button className="copy-btn">📋 Copy</button>
              </div>
              <div className="scene-meta">
                <div className="scene-meta-item">
                  <span className="scene-meta-label">Camera</span>
                  <span className="scene-meta-value">Tight close-up, subtle handheld shake</span>
                </div>
                <div className="scene-meta-item">
                  <span className="scene-meta-label">Character</span>
                  <span className="scene-meta-value">Dexter — boy genius, purple glasses, lab coat</span>
                </div>
                <div className="scene-meta-item">
                  <span className="scene-meta-label">Dialogue</span>
                  <span className="scene-meta-value">&quot;HAHAHA look at this goofy referee...&quot;</span>
                </div>
                <div className="scene-meta-item">
                  <span className="scene-meta-label">Style</span>
                  <span className="scene-meta-value">Pixar 3D, Octane render, vibrant colors</span>
                </div>
              </div>
              <div className="prompt-display">
                <div className="prompt-header">
                  <span>Flow Omni format</span>
                  <button className="copy-btn">Copy</button>
                </div>
                <div className="prompt-body">{`Tight close-up with subtle handheld shake. Dexter, a small 8-year-old boy genius, Pixar 3D animated style with oversized round head, orange-red bowl cut hair, large purple round glasses. He watches a holographic screen laughing, then freezes. He says with growing excitement "HAHAHA look at this goofy ass referee..." 3D animation, Pixar-Dreamworks render quality, subsurface scattering on skin, Octane render aesthetic. NOT photorealistic, NOT realistic skin. 5 seconds.`}</div>
              </div>
            </div>

            {/* Scene 2 */}
            <div className="scene-card">
              <div className="scene-card-header">
                <span className="scene-badge">🎬 Scene 2 — 00:05–00:10</span>
                <button className="copy-btn">📋 Copy</button>
              </div>
              <div className="scene-meta">
                <div className="scene-meta-item">
                  <span className="scene-meta-label">Camera</span>
                  <span className="scene-meta-value">Low angle dramatic push-in</span>
                </div>
                <div className="scene-meta-item">
                  <span className="scene-meta-label">Character</span>
                  <span className="scene-meta-value">Dexter scheming at his lab desk</span>
                </div>
                <div className="scene-meta-item">
                  <span className="scene-meta-label">Dialogue</span>
                  <span className="scene-meta-value">&quot;I&apos;m gonna build the ULTIMATE referee...&quot;</span>
                </div>
                <div className="scene-meta-item">
                  <span className="scene-meta-label">Style</span>
                  <span className="scene-meta-value">Dramatic laboratory lighting, green glow</span>
                </div>
              </div>
              <div className="prompt-display">
                <div className="prompt-header">
                  <span>Flow Omni format</span>
                  <button className="copy-btn">Copy</button>
                </div>
                <div className="prompt-body">{`Low angle dramatic push-in, camera slowly moving forward. Dexter sits at his massive laboratory desk covered in blueprints, rubbing his hands together with a devious grin. He says with scheming intensity "I'm gonna build the ULTIMATE referee... one that NEVER makes a bad call." Green chemical glow from bubbling tubes illuminates his face. 3D animation, Pixar-Dreamworks render quality, Octane render aesthetic. NOT photorealistic. 5 seconds.`}</div>
              </div>
            </div>
          </div>

          <div style={{ textAlign: "center", marginTop: 40 }}>
            <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginBottom: 16 }}>
              Showing 2 of 12 scenes — <Link href="/analyze" style={{ color: "var(--accent-light)" }}>analyze a video</Link> to see the full breakdown
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
