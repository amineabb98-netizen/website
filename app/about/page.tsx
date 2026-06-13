import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Video Prompt Factory — built by AI content creators who got tired of guessing prompts.",
};

export default function AboutPage() {
  return (
    <div className="legal-page container">
      <h1>About Video Prompt Factory</h1>
      <p className="last-updated">The tool we wished existed when we started.</p>

      <h2>Our Story</h2>
      <p>
        We&apos;re a team of AI content creators who spent hundreds of hours crafting
        animated TikTok videos — building character sheets, writing scene prompts,
        testing different AI models, and figuring out what actually works.
      </p>
      <p>
        After producing multiple viral Pixar-style animated series using tools like
        Google Flow, AutoFlow, and NanoBanana2, we realized something: the hardest
        part isn&apos;t the AI generation — it&apos;s writing the prompts.
      </p>
      <p>
        Every time we saw a video we loved, we&apos;d spend 30 minutes trying to
        reverse-engineer what prompts might have created it. &quot;What camera angle
        was that? How did they describe the character? What style-locking keywords
        keep it from drifting to photorealism?&quot;
      </p>
      <p>
        So we built Video Prompt Factory — a tool that does that analysis in
        10 seconds instead of 30 minutes. Paste any video URL, and our AI
        breaks it down into copy-paste prompts formatted for the exact model
        you&apos;re using.
      </p>

      <h2>What Makes Us Different</h2>
      <p>
        Unlike generic &quot;AI prompt generators,&quot; our tool is built by people who
        actually ship content. Our prompt templates come from real productions
        — not theory. We know which rendering keywords prevent style drift,
        how to format dialogue for lip-sync, and what camera directions
        actually produce cinematic results.
      </p>
      <p>
        That production experience is baked into every prompt we generate.
      </p>

      <h2>Our Mission</h2>
      <p>
        Make AI video creation accessible to everyone. Whether you&apos;re a
        first-time creator or a professional studio, you should be able to
        study any video and learn exactly how to recreate it.
      </p>

      <p style={{ marginTop: 40 }}>
        <Link href="/contact" className="btn btn-primary">Get in Touch</Link>
      </p>
    </div>
  );
}
