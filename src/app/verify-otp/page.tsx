'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/logo';

export default function VerifyOtpPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Check your email</CardTitle>
            <CardDescription>We've sent a 6-digit code to you. Please enter it below.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="otp">One-Time Code</Label>
                <Input id="otp" type="text" placeholder="123456" required maxLength={6} />
              </div>
              <Link href="/dashboard" passHref>
                <Button type="submit" className="w-full">
                  Verify
                </Button>
              </Link>
            </form>
            <div className="mt-4 text-center text-sm">
              <p className="text-muted-foreground">
                Didn't receive a code?{' '}
                <Button variant="link" className="p-0 h-auto">
                  Resend
                </Button>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
