import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-10 text-xs uppercase tracking-[0.3em] text-muted md:px-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with Next.js · GSAP · Lenis</span>
      </div>
    </footer>
  );
}
