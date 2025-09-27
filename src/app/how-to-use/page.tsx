export default function HowToUsePage() {
  return (
    <main className="px-5 md:px-6 py-8 text-[var(--text)]">
      <h1 className="text-xl font-semibold mb-4">How to use templates</h1>
      <ol className="list-decimal list-inside space-y-2 text-sm text-[var(--muted)]">
        <li>Download an asset from the detail page.</li>
        <li>Open in your preferred editor (Photoshop for PSD, Figma/Canva for design assets).</li>
        <li>Replace text, logos, and images to suit your project.</li>
        <li>Export optimized images for web or print.</li>
      </ol>
      <p className="mt-6 text-sm">Need help? Contact support via the Help center in the footer.</p>
    </main>
  );
}
