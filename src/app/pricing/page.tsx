import {Card,CardHeader,CardTitle,CardContent} from '@/components/ui/card';
import {Button} from '@/components/ui/button';
import Link from 'next/link';
export default function Pricing(){return <main className="container mx-auto p-6 space-y-6"><Link href="/">← Home</Link><h1 className="text-3xl font-semibold">Pricing</h1><Card><CardHeader><CardTitle>Preview access</CardTitle></CardHeader><CardContent className="space-y-3"><p>Project workspace preview. Paid plans are not yet available.</p><Button asChild><Link href="/signup">Get started</Link></Button></CardContent></Card></main>}
