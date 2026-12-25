import Image from "next/image";
import type { ReactNode } from "react";
import type { CategoryIcon } from "@/data/menu";

// Drawn on a 48 × 48 grid.
const drawings: Record<CategoryIcon, ReactNode> = {
  bread: (
    <>
      <path d="M12 40V23c-4-1-6-4-6-7 0-6 7-9 18-9s18 3 18 9c0 3-2 6-6 7v17a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2z" />
      <circle cx="20" cy="19" r="3.5" />
      <circle cx="29" cy="26" r="3.5" />
      <path d="M19 34c0-4 2-6 6-6 0 4-2 6-6 6z" />
    </>
  ),
  salad: (
    <>
      <path d="M4 25h40c0 9-6 15-13 17H17C10 40 4 34 4 25z" />
      <path d="M11 25c-3-8 1-14 9-15 3 5 2 11-1 15" />
      <path d="M12 13l5 12" />
      <path d="M22 13c3-6 9-8 14-6 1 6-2 12-8 18" />
      <path d="M33 11l-8 14" />
      <path d="M34 25a5 5 0 0 1 7-6c1 2 1 4 0 6" />
    </>
  ),
  cloche: (
    <>
      <path d="M7 34a17 17 0 0 1 34 0z" />
      <path d="M3 40h42" />
      <circle cx="24" cy="12.5" r="3" />
      <path d="M14 29a11 11 0 0 1 7-6" />
    </>
  ),
  cake: (
    <>
      <path d="M5 22L31 9c7 1 12 6 12 13z" />
      <path d="M5 22v17h38V22" />
      <path d="M5 30.5h38" />
    </>
  ),
  glass: (
    <>
      <path d="M13 5h22l1 11c0 8-5 13-12 13s-12-5-12-13z" />
      <path d="M12.5 15c4-3 8 2 12 0s7-2 11 0" />
      <path d="M24 29v14" />
      <path d="M15 43h18" />
    </>
  ),
};

/** The laurel wreath from the VPD logo with the category's drawing inside. */
export function CategoryEmblem({ icon }: { icon: CategoryIcon }) {
  return (
    <span className="emblem" aria-hidden="true">
      <Image src="/images/wreath.webp" alt="" width={420} height={420} sizes="128px" loading="eager" />
      <svg
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {drawings[icon]}
      </svg>
    </span>
  );
}
