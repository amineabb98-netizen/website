import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
  description: "Learn AI video creation, prompt engineering, and production workflows from real creators who ship viral content.",
};

const articles = [
  {
    slug: "7-part-formula",
    title: "The 7-Part Formula for Perfect AI Video Prompts",
    tag: "Prompt Engineering",
    emoji: "🎬",
    excerpt: "The battle-tested formula we use on every production — Camera, Character, Action, Dialogue, Environment, Style Lock, Sound.",
  },
  {
    slug: "style-locking-keywords",
    title: "Style-Locking: The Keywords That Prevent AI Style Drift",
    tag: "Prompt Engineering",
    emoji: "🔒",
    excerpt: "Why your Pixar character suddenly looks photorealistic — and the exact rendering keywords that stop it.",
  },
  {
    slug: "dialogue-prompts-lip-sync",
    title: "How to Write Dialogue Prompts That Actually Make Characters Talk",
    tag: "Prompt Engineering",
    emoji: "🗣️",
    excerpt: "The difference between characters standing silently and characters speaking with emotion and mouth movement.",
  },
  {
    slug: "flow-omni-vs-veo",
    title: "Google Flow Omni vs Veo 3.1: Which Model Wins?",
    tag: "AI Tools",
    emoji: "⚔️",
    excerpt: "We tested both models on the same prompts across 3 productions. Here are the honest results.",
  },
  {
    slug: "consistent-characters",
    title: "How to Create Consistent Characters Across AI Scenes",
    tag: "Production",
    emoji: "🎨",
    excerpt: "The character sheet technique that keeps your animated cast looking the same in every scene.",
  },
  {
    slug: "viral-tiktok-animation",
    title: "How I Made a Viral TikTok Animation in 2 Hours",
    tag: "Case Study",
    emoji: "🔥",
    excerpt: "Step-by-step breakdown of our Dexter World Cup animation — from concept to 500K views.",
  },
  {
    slug: "production-bible-guide",
    title: "The Production Bible: Your Blueprint for AI Video Series",
    tag: "Production",
    emoji: "📖",
    excerpt: "How a single planning document saves hours of work and keeps your entire series consistent.",
  },
  {
    slug: "scene-image-vs-video-prompts",
    title: "Scene Image vs Video Prompts: The Key Differences",
    tag: "Prompt Engineering",
    emoji: "📸",
    excerpt: "Scene image prompts are static with no dialogue. Video prompts need motion, sound, and speech. Here's exactly how they differ.",
  },
  {
    slug: "autoflow-complete-guide",
    title: "AutoFlow Complete Guide: Batch Processing AI Videos",
    tag: "AI Tools",
    emoji: "⚡",
    excerpt: "How to queue up 12 video prompts and let AutoFlow process them all overnight while you sleep.",
  },
];

export default function BlogPage() {
  return (
    <div style={{ paddingTop: 140, paddingBottom: 80 }}>
      <div className="container">
        <div className="section-header">
          <p className="section-label">Blog</p>
          <h1 className="section-title">Learn AI Video Creation</h1>
          <p className="section-subtitle">
            Real techniques from real productions. No theory — just what actually works.
          </p>
        </div>

        <div className="blog-grid">
          {articles.map((article) => (
            <Link href={`/blog/${article.slug}`} key={article.slug} style={{ textDecoration: "none", color: "inherit" }}>
              <div className="blog-card">
                <div className="blog-card-img">{article.emoji}</div>
                <div className="blog-card-body">
                  <p className="blog-card-tag">{article.tag}</p>
                  <h3>{article.title}</h3>
                  <p>{article.excerpt}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
