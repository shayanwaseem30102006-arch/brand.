import Link from 'next/link';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900 flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-4xl font-black uppercase tracking-tighter mb-4">About Us</h1>
      <p className="text-slate-500 mb-8 max-w-lg font-medium">Brand Apparel is dedicated to curated excellence. Our mission is to provide timeless, premium quality clothing that empowers your personal style without compromise.</p>
      <Link href="/" className="px-10 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-black transition-all uppercase tracking-tight shadow-xl shadow-slate-200">
        Back to Collection
      </Link>
    </main>
  );
}
