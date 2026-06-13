import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The 7-Part Formula for Perfect AI Video Prompts",
  description: "The battle-tested formula for writing AI video prompts that actually produce cinematic results. Camera, Character, Action, Dialogue, Environment, Style Lock, Sound.",
};

export default function SevenPartFormulaArticle() {
  return (
    <div className="article-page container">
      <Link href="/blog" style={{ color: "var(--text-muted)", fontSize: "0.85rem", display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 24 }}>
        ← Back to Blog
      </Link>
      <p className="blog-card-tag" style={{ marginBottom: 12 }}>Prompt Engineering</p>
      <h1>The 7-Part Formula for Perfect AI Video Prompts</h1>
      <div className="article-meta">
        <span>📅 June 12, 2026</span>
        <span>⏱️ 8 min read</span>
        <span>✍️ Video Prompt Factory Team</span>
      </div>

      <div className="article-body">
        <p>
          After producing three viral animated TikTok series and testing hundreds of prompts
          across Flow Omni, Veo 3.1, and Kling, we discovered something: <strong>the structure
          of your prompt matters more than the words you use.</strong>
        </p>
        <p>
          Most creators write prompts like they&apos;re describing a dream — vague, unstructured,
          hoping the AI figures it out. Professional prompt engineers write prompts like a
          film director writes a shot list — precise, layered, and technically specific.
        </p>
        <p>
          Here&apos;s the exact 7-part formula we use on every production.
        </p>

        <h2>The Formula</h2>
        <p>Every video prompt follows this structure in a single line:</p>
        <pre><code>{`CAMERA → CHARACTER ID → ACTION + BODY LANGUAGE → DIALOGUE WITH EMOTION → ENVIRONMENT → STYLE LOCK → SOUND + DURATION`}</code></pre>
        <p>Let&apos;s break down each part.</p>

        <h3>1. Camera Direction</h3>
        <p>
          Don&apos;t just say &quot;close-up.&quot; Tell the AI <em>how</em> the camera moves. Think like
          a cinematographer — what lens would you use? What angle? Is the camera moving?
        </p>
        <pre><code>{`❌ "Close-up of character"
✅ "Tight close-up with subtle handheld shake, low angle looking up at face"`}</code></pre>
        <p>
          The second version tells the AI three things: distance (tight close-up), movement
          (handheld shake), and angle (low, looking up). That&apos;s what produces cinematic shots
          instead of flat, static frames.
        </p>

        <h3>2. Character ID (Full Description Every Time)</h3>
        <p>
          This is the part most creators skip — and it&apos;s the #1 reason characters look
          different across scenes. <strong>You must repeat the full character description
          in every single prompt.</strong>
        </p>
        <pre><code>{`❌ "Dexter looks at the screen"
✅ "Dexter, a small 8-year-old boy genius, Pixar 3D animated style with oversized round head, bright orange-red bowl cut hair, large purple round glasses with thick lenses, big bright blue eyes, pale peach skin, white lab coat over purple shirt, black rubber gloves"`}</code></pre>
        <p>
          Yes, it&apos;s long. Yes, you repeat it 12 times. But this is what keeps your character
          looking like the same person across every scene.
        </p>

        <h3>3. Action + Body Language</h3>
        <p>
          Don&apos;t just describe what the character does — describe <em>how</em> they do it.
          Body language is what separates a stiff AI character from a living one.
        </p>
        <pre><code>{`❌ "He laughs"
✅ "He slaps his knee with one hand while throwing his head back, shoulders shaking with laughter, glasses sliding down his nose"`}</code></pre>

        <h3>4. Dialogue with Emotional Direction</h3>
        <p>
          This is the discovery that changed everything for us. If you put dialogue
          in quotes with an emotional delivery tag, the AI generates actual mouth
          movement and speaking energy — not silent characters.
        </p>
        <pre><code>{`❌ "He talks about his plan"
✅ He says with growing excitement turning to camera "I'm gonna build the ULTIMATE referee... one that NEVER makes a bad call!"`}</code></pre>
        <blockquote>
          <strong>Key insight:</strong> Without the &quot;He says...&quot; format, characters will
          just stand there doing actions silently. We learned this the hard way
          on our first production.
        </blockquote>

        <h3>5. Environment &amp; Props</h3>
        <p>
          Set the scene with specific details. Don&apos;t say &quot;a lab&quot; — describe what&apos;s
          in the lab. Props with readable text need the text spelled out explicitly.
        </p>

        <h3>6. Style Lock Block</h3>
        <p>
          This is your insurance policy against style drift. These rendering keywords
          tell the AI &quot;stay in this exact visual lane&quot;:
        </p>
        <pre><code>{`3D animation, Pixar-Dreamworks render quality, subsurface scattering on skin, large expressive eyes with visible catchlights, smooth stylized character surfaces, Octane render aesthetic, exaggerated cartoon proportions with oversized heads, vibrant saturated color palette. NOT photorealistic, NOT realistic skin, NOT live action, NOT 2D.`}</code></pre>
        <p>
          The negative constraints at the end are critical. Without them, the AI
          occasionally drifts from cartoon to photorealism mid-generation.
        </p>

        <h3>7. Sound Design + Duration</h3>
        <p>
          AI video models like Flow Omni can generate audio. Tell them what you want
          to hear — don&apos;t leave it to chance.
        </p>
        <pre><code>{`Sound of excited high-pitched yelling, crowd murmuring and turning, panicked shushing, and stadium ambient atmosphere. 5 seconds.`}</code></pre>

        <h2>The Complete Example</h2>
        <p>Here&apos;s all 7 parts combined into one real production prompt:</p>
        <div className="prompt-display">
          <div className="prompt-header"><span>Flow Omni — Production Ready</span></div>
          <div className="prompt-body">{`Tight close-up with subtle handheld shake, low angle looking up at face. Dexter, a small 8-year-old boy genius, Pixar 3D animated style with oversized round head, bright orange-red bowl cut hair, large purple round glasses with thick lenses, big bright blue eyes, pale peach skin, white lab coat over purple shirt, black rubber gloves. He slaps his knee with one hand while throwing his head back, shoulders shaking with laughter, glasses sliding down his nose. He says with growing excitement turning to camera "HAHAHA look at this goofy ass referee... he just called a foul on a GUY for BREATHING!" Blue holographic screen glowing in dark laboratory, bubbling green chemical tubes, sparking tesla coils. 3D animation, Pixar-Dreamworks render quality, subsurface scattering on skin, large expressive eyes with visible catchlights, smooth stylized character surfaces, Octane render aesthetic, exaggerated cartoon proportions with oversized heads, vibrant saturated color palette. NOT photorealistic, NOT realistic skin, NOT live action, NOT 2D. Sound of laughter trailing off into a low scheming hum and a single dramatic piano note. 5 seconds.`}</div>
        </div>

        <h2>Quick Checklist</h2>
        <p>Before you submit any prompt, check these boxes:</p>
        <ul>
          <li>✅ Camera has movement AND angle specified</li>
          <li>✅ Character has FULL visual description (not just a name)</li>
          <li>✅ Body language accompanies every action</li>
          <li>✅ Dialogue uses &quot;He/She says with [emotion]&quot; format</li>
          <li>✅ Environment has specific props and lighting</li>
          <li>✅ Style lock block with 7+ keywords and 4 negatives</li>
          <li>✅ Sound design has 3+ layered elements</li>
          <li>✅ Duration specified (5-8 seconds)</li>
        </ul>

        <p>
          Want to skip the manual work? <Link href="/analyze">Try Video Prompt Factory</Link> — paste
          any video URL and get prompts in this exact format, automatically.
        </p>
      </div>
    </div>
  );
}
