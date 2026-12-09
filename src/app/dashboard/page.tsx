import Link from 'next/link';
import { Button } from '@/components/ui/button';
export default function DashboardPage(){return <div className="space-y-4"><h1 className="text-3xl font-semibold">Workspace</h1><p className="text-muted-foreground">Manage your projects and client updates.</p><Button asChild><Link href="/dashboard/projects">View projects</Link></Button></div>}
