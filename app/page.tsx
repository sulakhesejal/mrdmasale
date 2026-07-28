import ComingSoonVideo from "@/components/ComingSoonVideo";

export default function Home() {
  return (
    <main className="relative flex h-screen w-screen items-center justify-center overflow-hidden bg-black">
      <ComingSoonVideo />
      
      {/* Subtle overlay for text readability over background video */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px] pointer-events-none" />

      {/* Hero content over full-screen video */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white drop-shadow-2xl">
          Coming Soon
        </h1>
        <p className="mt-3 text-lg sm:text-2xl font-medium tracking-wide text-neutral-200 drop-shadow-md">
          MRD Masale
        </p>
      </div>
    </main>
  );
}
