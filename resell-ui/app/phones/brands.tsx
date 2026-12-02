import type { ReactNode } from "react";

export interface PhoneBrand {
  id: string;
  name: string;
  logo: ReactNode;
}

export const PHONE_BRANDS: PhoneBrand[] = [
  {
    id: "apple",
    name: "Apple",
    logo: (
      <svg aria-hidden="true" viewBox="0 0 24 28" className="h-8 w-7 fill-[#111827]">
        <path d="M19.66 14.84c-.03-2.96 2.42-4.39 2.53-4.46-1.38-2.02-3.53-2.3-4.29-2.33-1.8-.19-3.55 1.08-4.47 1.08-.93 0-2.34-1.06-3.85-1.03-1.96.03-3.79 1.16-4.8 2.93-2.08 3.6-.53 8.9 1.47 11.81.99 1.43 2.16 3.03 3.69 2.97 1.49-.06 2.05-.96 3.85-.96 1.8 0 2.31.96 3.86.92 1.6-.02 2.61-1.43 3.58-2.86 1.14-1.66 1.6-3.28 1.62-3.36-.04-.02-3.16-1.21-3.19-4.71ZM16.72 6.08c.81-.99 1.36-2.36 1.21-3.74-1.17.05-2.61.78-3.44 1.76-.74.86-1.4 2.27-1.23 3.61 1.31.1 2.65-.66 3.46-1.63Z" />
      </svg>
    ),
  },
  {
    id: "samsung",
    name: "Samsung",
    logo: (
      <span className="inline-flex items-center justify-center rounded-[999px] bg-[#1428a0] px-3 py-1.5 text-[10px] font-extrabold tracking-[0.08em] text-white -rotate-6">
        SAMSUNG
      </span>
    ),
  },
  {
    id: "oneplus",
    name: "OnePlus",
    logo: (
      <svg aria-hidden="true" viewBox="0 0 32 32" className="h-8 w-8">
        <path
          d="M5 7h11v2.5H7.5V25H23v-8.5h2.5V27.5H5V7Zm18-3h2.5v3.5H29V10h-3.5v3.5H23V10h-3.5V7.5H23V4Z"
          fill="#eb0028"
        />
        <path d="M13 13.2h3.2v9.6h-2.3v-7.5H13v-2.1Z" fill="#eb0028" />
      </svg>
    ),
  },
  {
    id: "google",
    name: "Google",
    logo: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-8 w-8">
        <path
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09Z"
          fill="#4285F4"
        />
        <path
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
          fill="#34A853"
        />
        <path
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84Z"
          fill="#FBBC05"
        />
        <path
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"
          fill="#EA4335"
        />
      </svg>
    ),
  },
  {
    id: "xiaomi",
    name: "Xiaomi",
    logo: (
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#ff6900] text-xs font-extrabold tracking-tight text-white">
        mi
      </span>
    ),
  },
  {
    id: "redmi",
    name: "Redmi",
    logo: (
      <span className="text-base font-bold tracking-tight text-[#e11d48]">
        Redmi
      </span>
    ),
  },
  {
    id: "vivo",
    name: "Vivo",
    logo: (
      <span className="text-lg font-extrabold tracking-tight text-[#2563eb]">
        vivo
      </span>
    ),
  },
  {
    id: "oppo",
    name: "OPPO",
    logo: (
      <span className="text-base font-bold tracking-[0.06em] text-[#147a47]">
        oppo
      </span>
    ),
  },
  {
    id: "realme",
    name: "Realme",
    logo: (
      <span className="inline-flex items-center justify-center rounded bg-[#ffd400] px-2.5 py-0.5 text-xs font-bold tracking-tight text-[#111827]">
        realme
      </span>
    ),
  },
  {
    id: "motorola",
    name: "Motorola",
    logo: (
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#111827] text-white">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
          <path d="M12 4 6.5 18h2.2l1.8-5 1.5 3.6 1.5-3.6 1.8 5h2.2L12 4Z" />
        </svg>
      </span>
    ),
  },
  {
    id: "nothing",
    name: "Nothing",
    logo: (
      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#1f2937]">
        NOTHING
      </span>
    ),
  },
  {
    id: "other",
    name: "Other",
    logo: (
      <span className="inline-flex items-center gap-1 text-[#273b31]">
        <span className="h-1.5 w-1.5 rounded-full bg-current" />
        <span className="h-1.5 w-1.5 rounded-full bg-current" />
        <span className="h-1.5 w-1.5 rounded-full bg-current" />
      </span>
    ),
  },
];
