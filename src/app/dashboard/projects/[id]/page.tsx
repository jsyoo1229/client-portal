import {notFound} from 'next/navigation';
import {createClient} from '@/utils/supabase/server';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Card,CardContent,CardHeader,CardTitle} from '@/components/ui/card';
import {updateProject,deleteProject} from '../actions';
import Link from 'next/link';
export default async function Project({params}:{params:Promise<{id:string}>}){const {id}=await params;const s=await createClient();const {data:p,error}=await s.from('portal_projects').select('id,title,description,status').eq('id',id).maybeSingle();if(error||!p)notFound();return <div className="space-y-6"><Link href="/dashboard/projects">← All projects</Link><Card><CardHeader><CardTitle>{p.title}</CardTitle></CardHeader><CardContent><form action={updateProject} className="space-y-3"><input type="hidden" name="id" value={id}/><label>Title<Input name="title" defaultValue={p.title} required maxLength={120}/></label><label>Description<Input name="description" defaultValue={p.description} maxLength={1000}/></label><label>Status <select name="status" defaultValue={p.status}><option value="planned">Planned</option><option value="in_progress">In progress</option><option value="completed">Completed</option></select></label><Button type="submit">Save changes</Button></form><form action={deleteProject} className="mt-4"><input type="hidden" name="id" value={id}/><Button variant="destructive" type="submit">Delete project</Button></form></CardContent></Card></div>}
