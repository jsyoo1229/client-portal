import { NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
export async function GET(request:Request){const url=new URL(request.url);const code=url.searchParams.get('code');if(code){const supabase=await createClient();const {error}=await supabase.auth.exchangeCodeForSession(code);if(!error)return NextResponse.redirect(new URL('/dashboard',url));}const target=new URL('/login',url);target.searchParams.set('error',url.searchParams.get('error_code')==='otp_expired'?'otp_expired':'confirmation');return NextResponse.redirect(target);}
