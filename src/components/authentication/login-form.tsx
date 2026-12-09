'use client';
import { Button } from '@/components/ui/button';
import { login } from '@/app/login/actions';
import { useState } from 'react';
import { AuthenticationForm } from '@/components/authentication/authentication-form';
import Link from 'next/link';
export function LoginForm({initialMessage}:{initialMessage?:string}) {
 const [email,setEmail]=useState('');const [password,setPassword]=useState('');const [message,setMessage]=useState(initialMessage||'');const [pending,setPending]=useState(false);
 async function handleLogin(e:React.FormEvent){e.preventDefault();setPending(true);try{const data=await login({email,password});if(data?.error)setMessage(data.error);}finally{setPending(false);}}
 return <form onSubmit={handleLogin} className="px-6 md:px-10 py-8 gap-6 flex flex-col"><h1 className="text-3xl font-semibold">Log in to your account</h1>{message&&<p role="status">{message}</p>}<AuthenticationForm email={email} onEmailChange={setEmail} password={password} onPasswordChange={setPassword}/><Button disabled={pending} type="submit">{pending?'Signing in…':'Log in'}</Button><p>New here? <Link href="/signup" className="underline">Sign up</Link></p></form>;
}
