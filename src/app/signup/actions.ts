'use server';
import { createClient } from '@/utils/supabase/server';
export async function signup(data:{email:string;password:string}){if(data.password.length<8)return {message:'Use at least 8 characters.'};const supabase=await createClient();const url=process.env.NEXT_PUBLIC_SITE_URL;if(!url)return {message:'Signup is not configured.'};const {error}=await supabase.auth.signUp({...data,options:{emailRedirectTo:new URL('/auth/callback',url).toString()}});return {message:error?'Unable to sign up. Try again later.':'Check your email for a confirmation link.'};}
