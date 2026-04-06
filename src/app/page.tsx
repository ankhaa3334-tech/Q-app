"use client";
import { AppSidebar } from "./_components/AppSidebar";
import { Header } from "./header/Header";
import SwitchCards from "./_components/SwitchCards";
import { useState } from "react";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const hasClerk = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

export default function Home() {
  const [step, setStep] = useState<number>(1);
  const [selectedArticleId, setSelectedArticleId] = useState<string>("");

  return (
    <div className="min-h-screen w-full bg-transparent text-slate-100">
      <Header />
      {hasClerk ? (
        <>
          <SignedIn>
            <div className="mx-auto flex min-h-[calc(100vh-73px)] w-full max-w-[1600px]">
              <AppSidebar
                setStep={setStep}
                setSelectedArticleId={setSelectedArticleId}
                selectedArticleId={selectedArticleId}
              />
              <main className="flex min-w-0 flex-1 justify-center px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
                <SwitchCards
                  step={step}
                  setStep={setStep}
                  selectedArticleId={selectedArticleId}
                />
              </main>
            </div>
          </SignedIn>
          <SignedOut>
            <div className="flex min-h-[calc(100vh-73px)] items-center justify-center px-4 py-10">
              <Card className="w-full max-w-sm border border-white/10 bg-white/8 text-center shadow-[0_24px_80px_rgba(2,6,23,0.5)] backdrop-blur-2xl">
                <CardHeader className="gap-2">
                  <CardTitle className="text-xl font-semibold">
                    Sign in required 🔒
                  </CardTitle>
                  <CardDescription className="text-sm text-slate-400">
                    You need to be singed in to continue.
                    <br />
                    Please sign in to access this feature.
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </SignedOut>
        </>
      ) : (
        <div className="flex min-h-[calc(100vh-73px)] items-center justify-center px-4 py-10">
          <Card className="w-full max-w-lg border border-white/10 bg-white/8 text-center shadow-[0_24px_80px_rgba(2,6,23,0.5)] backdrop-blur-2xl">
            <CardHeader className="gap-2">
              <CardTitle className="text-xl font-semibold text-slate-100">
                Clerk тохируулаагүй байна
              </CardTitle>
              <CardDescription className="text-sm text-slate-400">
                Vercel дээр <code>NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY</code> болон
                <code> CLERK_SECRET_KEY</code> env нэмбэл authentication ажиллана.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      )}
    </div>
  );
}
