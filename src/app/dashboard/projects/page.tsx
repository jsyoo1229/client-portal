import Link from 'next/link';
import {createClient} from '@/utils/supabase/server';
import {Button} from '@/components/ui/button';
import {Card,CardHeader,CardTitle,CardContent} from '@/components/ui/card';
import {Input} from '@/components/ui/input';
import {createProject} from './actions';
export default async function Projects(){const s=await createClient();const {data,error}=await s.from('portal_projects').select('id,title,description,status').order('created_at',{ascending:false});return <div className="space-y-6"><h1 className="text-3xl font-semibold">Projects</h1><Card><CardHeader><CardTitle>New project</CardTitle></CardHeader><CardContent><form className="space-y-3" action={createProject}><Input aria-label="Project name" name="title" placeholder="Project name" required maxLength={120}/><Input aria-label="Description" name="description" placeholder="Description" maxLength={1000}/><Button type="submit">Create project</Button></form></CardContent></Card>{error?<p role="alert">Unable to load projects. Check database setup.</p>:data?.length?<div className="grid gap-4 md:grid-cols-2">{data.map(p=><Card key={p.id}><CardHeader><CardTitle><Link href={'/dashboard/projects/'+p.id}>{p.title}</Link></CardTitle></CardHeader><CardContent><p>{p.description}</p><p>{p.status.replaceAll('_',' ')}</p></CardContent></Card>)}</div>:<p>No projects yet.</p>}</div>}
