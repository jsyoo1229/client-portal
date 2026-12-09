'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/utils/supabase/server';
export async function login(data:{email:string;password:string}){const supabase=await createClient();const {error}=await supabase.auth.signInWithPassword(data);if(error)return {error:error.code==='email_not_confirmed'?'Confirm your email first.':'Invalid email or password, or temporarily unavailable.'};revalidatePath('/','layout');redirect('/dashboard');}
