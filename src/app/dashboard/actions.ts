'use server';
import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';
export async function logout(){const s=await createClient();const {error}=await s.auth.signOut({scope:'local'});if(error)throw new Error('Unable to sign out');redirect('/login');}
