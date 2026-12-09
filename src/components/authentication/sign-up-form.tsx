'use client';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { AuthenticationForm } from '@/components/authentication/authentication-form';
import { signup } from '@/app/signup/actions';
import Link from 'next/link';
export function SignupForm(){const [email,setEmail]=useState('');const [password,setPassword]=useState('');const [message,setMessage]=useState('');const [pending,setPending]=useState(false);
 async function handleSignup(e:React.FormEvent){e.preventDefault();setPending(true);try{const result=await signup({email,password});setMessage(result.message);}finally{setPending(false);}}
 return <form onSubmit={handleSignup} className="px-6 md:px-10 py-8 gap-6 flex flex-col"><h1 className="text-3xl font-semibold">Create your account</h1>{message&&<p role="status">{message}</p>}<AuthenticationForm signup email={email} onEmailChange={setEmail} password={password} onPasswordChange={setPassword}/><Button type="submit" disabled={pending}>{pending?'Creating account…':'Sign up'}</Button><p>Already registered? <Link href="/login" className="underline">Log in</Link></p></form>;
}
