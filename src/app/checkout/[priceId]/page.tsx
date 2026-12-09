import {redirect,notFound} from 'next/navigation';
import {createClient} from '@/utils/supabase/server';
import {CheckoutContents} from '@/components/checkout/checkout-contents';
import '../../../styles/checkout.css';
import Link from 'next/link';
export default async function Checkout({params}:{params:Promise<{priceId:string}>}){const {priceId}=await params;if(process.env.BILLING_SANDBOX_ENABLED!=='true'||process.env.NEXT_PUBLIC_PADDLE_ENV!=='sandbox'||!process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN||!process.env.PADDLE_SANDBOX_PRICE_ID||priceId!==process.env.PADDLE_SANDBOX_PRICE_ID)notFound();const s=await createClient();const {data:{user}}=await s.auth.getUser();if(!user)redirect('/login');if(!user.email||!user.email_confirmed_at)redirect('/login');return <main className="container mx-auto p-6 space-y-4"><Link href="/pricing">← Pricing</Link><h1 className="text-3xl font-semibold">Sandbox checkout</h1><p>Test payments only. No real charges or plan activation.</p><CheckoutContents userEmail={user.email}/></main>}
