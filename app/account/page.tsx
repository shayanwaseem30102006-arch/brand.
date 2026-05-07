import Link from 'next/link';

export default function AccountPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900 flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-4xl font-black uppercase tracking-tighter mb-4">Account</h1>
      <p className="text-slate-500 mb-8 max-w-md font-medium">Your personal space is currently being tailored. Soon you'll be able to manage your profile and preferences here.</p>
      <Link href="/" className="px-10 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-black transition-all uppercase tracking-tight shadow-xl shadow-slate-200">
        Back to Collection
      </Link>
    </main>
  );
}
