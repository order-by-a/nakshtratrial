import { ShieldCheck } from 'lucide-react';

export default function Loading() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <ShieldCheck className="h-12 w-12 animate-pulse text-primary" />
        <p className="font-headline text-lg font-medium text-foreground">
          Loading Nakshatra Sentinel...
        </p>
      </div>
    </div>
  );
}
