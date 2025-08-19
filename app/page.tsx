'use client';


import { SignedIn, SignedOut } from "@clerk/clerk-react";
import { UserButton } from "@clerk/nextjs";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-2 items-center">
      <SignedIn>
        <UserButton />
      </SignedIn>
      <SignedOut>
        <Link href="/sign-in">Try signing in</Link>
        <Link href="/sign-up">Try signing up</Link>
      </SignedOut>
    </div>
  );
}
