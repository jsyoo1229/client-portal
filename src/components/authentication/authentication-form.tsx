import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

interface Props {
  signup?: boolean;
  email: string;
  password: string;
  onEmailChange: (email: string) => void;
  onPasswordChange: (password: string) => void;
}

export function AuthenticationForm({ email, onEmailChange, onPasswordChange, password, signup }: Props) {
 const [show,setShow]=useState(false);
  return (
    <>
      <div className="grid w-full max-w-sm items-center gap-1.5 mt-2">
        <Label className={'text-muted-foreground leading-5'} htmlFor="email">
          Email address
        </Label>
        <Input
          className={'border-border rounded-xs'}
          type="email"
          required
          id="email"
          autoComplete={'username'}
          value={email}
          onChange={(e) => onEmailChange(e.target.value)}
        />
      </div>
      <div className="grid w-full max-w-sm items-center gap-1.5">
        <Label className={'text-muted-foreground leading-5'} htmlFor="password">
          Password
        </Label>
        <Input
          className={'border-border rounded-xs'}
          type={show ? "text" : "password"}
          required
          minLength={signup ? 8 : undefined}
          id="password"
          autoComplete={signup ? "new-password" : "current-password"}
          value={password}
          onChange={(e) => onPasswordChange(e.target.value)}
        />
        <Button type="button" variant="outline" onClick={()=>setShow(!show)}>{show?'Hide password':'Show password'}</Button>
      </div>
    </>
  );
}
