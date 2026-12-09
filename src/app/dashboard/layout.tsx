import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { logout } from './actions';
export default async function DashboardLayout({children}:{children:React.ReactNode}){const s=await createClient();const {data:{user}}=await s.auth.getUser();if(!user)redirect('/login');return <div className="min-h-svh"><header className="border-b"><div className="container mx-auto flex flex-wrap items-center gap-4 p-4"><Link className="font-semibold" href="/dashboard">Client Portal</Link><Link href="/dashboard/projects">Projects</Link><Link href="/pricing">Pricing</Link><div className="ml-auto"><form action={logout}><Button variant="outline" type="submit">Log out</Button></form></div></div></header><main className="container mx-auto p-6">{children}</main></div>}
