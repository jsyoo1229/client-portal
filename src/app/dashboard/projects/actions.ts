'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/utils/supabase/server';
const statuses=['planned','in_progress','completed'];
async function authorized(){const s=await createClient();const {data:{user}}=await s.auth.getUser();if(!user)redirect('/login');return {s,user};}
export async function createProject(f:FormData){const {s,user}=await authorized();const title=String(f.get('title')||'').trim();const description=String(f.get('description')||'').trim();if(!title||title.length>120||description.length>1000)throw new Error('Invalid project');const {error}=await s.from('portal_projects').insert({owner_id:user.id,title,description});if(error)throw new Error('Project creation failed');revalidatePath('/dashboard/projects');}
export async function updateProject(f:FormData){const {s,user}=await authorized();const id=String(f.get('id'));const title=String(f.get('title')||'').trim();const description=String(f.get('description')||'').trim();const status=String(f.get('status'));if(!title||title.length>120||description.length>1000||!statuses.includes(status))throw new Error('Invalid project');const {error}=await s.from('portal_projects').update({title,description,status}).eq('id',id).eq('owner_id',user.id);if(error)throw new Error('Update failed');revalidatePath('/dashboard/projects');revalidatePath('/dashboard/projects/'+id);}
export async function deleteProject(f:FormData){const {s,user}=await authorized();const {error}=await s.from('portal_projects').delete().eq('id',String(f.get('id'))).eq('owner_id',user.id);if(error)throw new Error('Delete failed');revalidatePath('/dashboard/projects');redirect('/dashboard/projects');}
