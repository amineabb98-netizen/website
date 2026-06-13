import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Video Prompt Factory handles your data, cookies, and third-party advertising.",
};

export default function PrivacyPage() {
  return (
    <div className="legal-page container">
      <h1>Privacy Policy</h1>
      <p className="last-updated">Last updated: June 13, 2026</p>

      <h2>1. Information We Collect</h2>
      <p>
        When you use Video Prompt Factory, we may collect the following information:
      </p>
      <ul>
        <li><strong>Video URLs:</strong> The URLs you submit for analysis. We do not permanently store the video content itself.</li>
        <li><strong>Account information:</strong> If you create an account — your email address and display name.</li>
        <li><strong>Usage data:</strong> Pages visited, features used, and analysis history to improve our service.</li>
        <li><strong>Device information:</strong> Browser type, operating system, and screen resolution for compatibility.</li>
      </ul>

      <h2>2. How We Use Your Information</h2>
      <p>We use the collected information to:</p>
      <ul>
        <li>Process your video analysis requests</li>
        <li>Maintain your analysis history (if you have an account)</li>
        <li>Improve our AI analysis accuracy and prompt quality</li>
        <li>Send important service updates (with your consent)</li>
      </ul>

      <h2>3. Third-Party Services</h2>
      <p>We use the following third-party services:</p>
      <ul>
        <li><strong>Google Gemini API:</strong> To analyze video content. Video data is processed according to Google&apos;s AI terms of service.</li>
        <li><strong>Google AdSense:</strong> To display relevant advertisements. Google uses cookies to serve ads based on your browsing history. You can opt out of personalized advertising at <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google Ad Settings</a>.</li>
        <li><strong>Google Analytics:</strong> To understand how visitors use our site.</li>
      </ul>

      <h2>4. Cookies</h2>
      <p>
        We use cookies and similar technologies for essential site functionality,
        analytics, and advertising. Third-party advertisers (including Google
        AdSense) may use cookies to serve ads based on your prior visits to our
        site or other websites. You can manage your cookie preferences through
        your browser settings.
      </p>

      <h2>5. Data Security</h2>
      <p>
        We implement industry-standard security measures to protect your data.
        However, no method of transmission over the internet is 100% secure.
      </p>

      <h2>6. Your Rights</h2>
      <p>You have the right to:</p>
      <ul>
        <li>Access your personal data</li>
        <li>Request deletion of your data</li>
        <li>Opt out of personalized advertising</li>
        <li>Export your analysis history</li>
      </ul>

      <h2>7. Contact</h2>
      <p>
        For any privacy-related questions, contact us at{" "}
        <strong>privacy@videopromptfactory.com</strong>.
      </p>
    </div>
  );
}
