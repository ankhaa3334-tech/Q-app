import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";

const hasClerk = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

export function Header() {
  return (
    <header className="sticky top-0 z-20 flex h-[73px] w-full items-center justify-between border-b border-white/10 bg-slate-950/35 px-5 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex items-center gap-4">
        <div className="text-[22px] font-semibold tracking-[-0.02em] text-slate-100">
          Quiz app
        </div>
      </div>
      <div className="flex items-center gap-3">
        {hasClerk ? (
          <>
            <SignedOut>
              <SignInButton />
              <SignUpButton>
                <button className="h-10 cursor-pointer rounded-full bg-blue-500 px-5 text-sm font-medium text-slate-950 transition-colors hover:bg-blue-400">
                  Sign Up
                </button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
          </>
        ) : (
          <div className="rounded-full border border-amber-400/25 bg-amber-400/10 px-4 py-2 text-sm text-amber-100 backdrop-blur-md">
            Clerk env missing
          </div>
        )}
      </div>
    </header>
  );
}
