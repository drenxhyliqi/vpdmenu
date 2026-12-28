import Image from "next/image";
import type { ReactNode } from "react";
import type { CategoryIcon } from "@/data/menu";

// Drawn on a 48 × 48 grid.
const drawings: Record<CategoryIcon, ReactNode> = {
  soup: (
    <>
      <path d="M5 23h38c0 9-6 15-13 17H18C11 38 5 32 5 23z" />
      <path d="M17 16c-3-3 3-5 0-9" />
      <path d="M31 16c-3-3 3-5 0-9" />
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
  pot: (
    <>
      <path d="M9 21h30v14a6 6 0 0 1-6 6H15a6 6 0 0 1-6-6z" />
      <path d="M12 21a12 9 0 0 1 24 0" />
      <path d="M24 12V7" />
      <path d="M9 27H4M39 27h5" />
    </>
  ),
  pasta: (
    <>
      <path d="M4 25h40c0 9-6 14-13 16H17C10 39 4 34 4 25z" />
      <path d="M9 25c0-11 14-11 14 0" />
      <path d="M16 18c1-11 17-11 17 7" />
      <path d="M31 16c5-3 9 2 8 9" />
    </>
  ),
  flame: (
    <>
      <path d="M25 4c1 9 13 13 13 25a14 14 0 0 1-28 0c0-6 3-10 6-13 0 4 2 6 4 7 2-6 1-13 5-19z" />
      <path d="M24 43c-4 0-6-3-6-6 0-4 4-5 6-9 3 4 6 5 6 9 0 3-2 6-6 6z" />
    </>
  ),
  pizza: (
    <>
      <path d="M5 13c11-8 27-8 38 0L24 44z" />
      <path d="M10 20c8-5 20-5 28 0" />
      <circle cx="20" cy="26" r="2" />
      <circle cx="28" cy="25" r="2" />
      <circle cx="24" cy="34" r="2" />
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
      <path d="M11 15h26l-3 28H14z" />
      <path d="M12.5 27h23" />
      <path d="M23 15l3-11h7" />
    </>
  ),
  cup: (
    <>
      <path d="M7 20h28v10a11 11 0 0 1-11 11h-6A11 11 0 0 1 7 30z" />
      <path d="M35 23h3a5 5 0 0 1 0 10h-4" />
      <path d="M16 14c-3-3 3-5 0-9M26 14c-3-3 3-5 0-9" />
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
