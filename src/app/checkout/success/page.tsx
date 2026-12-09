import Link from 'next/link';
export default function Success(){return <main className="container mx-auto p-6 space-y-4"><h1 className="text-3xl font-semibold">Test checkout submitted</h1><p>Payment status must be verified by the webhook. No live subscription has been activated.</p><Link href="/dashboard">Return to workspace</Link></main>}
