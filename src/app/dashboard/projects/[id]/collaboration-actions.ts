'use server';
import {createClient} from '@/utils/supabase/server';
import {revalidatePath} from 'next/cache';
import {redirect} from 'next/navigation';

async function owner(form:FormData){
 const id=String(form.get('id')||'');
 const s=await createClient(); const {data:{user}}=await s.auth.getUser();
 if(!user)redirect('/login');
 const {data,error}=await s.from('portal_projects').select('id').eq('id',id).eq('owner_id',user.id).maybeSingle();
 if(error||!data)throw new Error('Project not found or not authorized');
 return {s,id};
}
export async function inviteClient(f:FormData){
 const {s,id}=await owner(f);const email=String(f.get('email')||'').trim().toLowerCase();
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>254)throw new Error('Invalid email');
 const {error}=await s.from('portal_members').insert({project_id:id,email});if(error&&error.code!=='23505')throw new Error('Unable to invite');
 revalidatePath('/dashboard/projects/'+id);
}
export async function removeClient(f:FormData){
 const {s,id}=await owner(f);const {error}=await s.from('portal_members').delete().eq('project_id',id).eq('email',String(f.get('email')));if(error)throw new Error('Unable to remove client');revalidatePath('/dashboard/projects/'+id);
}
export async function addUpdate(f:FormData){
 const {s,id}=await owner(f);const body=String(f.get('body')||'').trim();if(!body||body.length>2000)throw new Error('Invalid update');
 const {error}=await s.from('portal_updates').insert({project_id:id,body});if(error)throw new Error('Unable to post update');revalidatePath('/dashboard/projects/'+id);
}
export async function uploadFile(f:FormData){
 const {s,id}=await owner(f);const file=f.get('file');
 if(!(file instanceof File)||file.size<1||file.size>10*1024*1024)throw new Error('File must be 10 MB or smaller');
 const types=['application/pdf','image/png','image/jpeg','text/plain','text/csv','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
 if(!types.includes(file.type))throw new Error('Unsupported file type');
 const name=file.name.replace(/[^a-zA-Z0-9_.-]/g,'_').slice(0,120)||'file';const path=id+'/'+crypto.randomUUID()+'-'+name;
 const {error}=await s.storage.from('portal-private').upload(path,file,{upsert:false,contentType:file.type});if(error)throw new Error('Unable to upload');revalidatePath('/dashboard/projects/'+id);
}
export async function removeFile(f:FormData){
 const {s,id}=await owner(f);const name=String(f.get('name')||'');if(!name||name.includes('/')||name.includes('\\'))throw new Error('Invalid file name');
 const {error}=await s.storage.from('portal-private').remove([id+'/'+name]);if(error)throw new Error('Unable to delete file');revalidatePath('/dashboard/projects/'+id);
}
