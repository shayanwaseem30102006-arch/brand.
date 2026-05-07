'use client';

import Link from 'next/link';

export default function ForgePage() {
  return (
    <main className="min-h-screen bg-white text-slate-900 flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-4xl font-black uppercase tracking-tighter mb-4">
        Media<span className="text-slate-400">Forge</span>
      </h1>
      <p className="text-slate-500 mb-8 max-w-md font-medium">Experimental media processing and digital asset creation. This sector of the armory is currently under maintenance for theme alignment.</p>
      <Link href="/" className="px-10 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-black transition-all uppercase tracking-tight shadow-xl shadow-slate-200">
        Return to Collection
      </Link>
    </main>
  );
}
