import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[linear-gradient(110deg,#10251f_0%,#003d2e_100%)] pb-3 pt-1 sm:pb-8">
      <div className="lg:container mx-auto px-4">
        <div className="bg-[linear-gradient(110deg,#10251f_0%,#003d2e_100%)] px-7 py-8 text-white sm:px-10 sm:py-10">
          <div className="grid gap-8 sm:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <Link href="/" className="inline-flex items-center gap-2 text-xl font-bold tracking-tight">
                <span className="relative flex h-5 w-5 items-center justify-center">
                  <span className="absolute left-0 top-1 h-3 w-3 rounded-[3px] bg-[#148c58]" />
                  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-[3px] bg-[#8ddbb2]" />
                </span>
                resell
              </Link>
              <p className="mt-3 text-xs text-white/55">A better value. A second life.</p>
            </div>

            <div>
              <h2 className="text-xs font-semibold">Company</h2>
              <Link href="#how-it-works" className="mt-3 block text-xs text-white/55 hover:text-white">
                About Us
              </Link>
              <Link href="#faq" className="mt-2 block text-xs text-white/55 hover:text-white">
                Contact us
              </Link>
            </div>

            <div>
              <h2 className="text-xs font-semibold">Resources</h2>
              <Link href="#categories" className="mt-3 block text-xs text-white/55 hover:text-white">
                Categories
              </Link>
              <Link href="#faq" className="mt-2 block text-xs text-white/55 hover:text-white">
                Help Center
              </Link>
            </div>

            <div>
              <h2 className="text-xs font-semibold">Legal</h2>
              <span className="mt-3 block text-xs text-white/55">Privacy Policy</span>
              <span className="mt-2 block text-xs text-white/55">Terms of Service</span>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-5 text-[11px] text-white/55 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Resell. All rights reserved.</p>
            <div aria-label="Social media" className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 font-semibold text-white/75">𝕏</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 font-semibold text-white/75">◎</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-[9px] font-semibold text-white/75">in</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}