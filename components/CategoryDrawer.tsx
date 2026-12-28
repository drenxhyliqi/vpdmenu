"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { Category } from "@/data/menu";
import { CategoryEmblem } from "./CategoryEmblem";

interface CategoryDrawerProps {
  menu: Category[];
  activeId?: string;
}

/** A button that opens the side menu, which filters the page to one category. */
export function CategoryDrawer({ menu, activeId }: CategoryDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();
  const open = () => {
    dialogRef.current?.showModal();
    // Otherwise the browser focuses the X and draws an outline around it.
    dialogRef.current?.focus();
  };

  return (
    <>
      <button
        type="button"
        className="drawer-open"
        aria-label="Hap kategoritë"
        aria-haspopup="dialog"
        onClick={open}
      >
        <svg viewBox="0 0 20 14" width="22" height="16" aria-hidden="true">
          <path
            d="M1 1h18M1 7h18M1 13h11"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <dialog
        ref={dialogRef}
        className="drawer"
        tabIndex={-1}
        aria-label="Kategoritë"
        // A click on the dialog element itself is a click outside its content.
        onClick={(event) => {
          const box = event.currentTarget.getBoundingClientRect();
          if (event.target === event.currentTarget && event.clientX < box.left) close();
        }}
      >
        <div className="drawer-head">
          <h2>Kategoritë</h2>
          <button type="button" className="drawer-close" aria-label="Mbyll" onClick={close}>
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <path
                d="M5 5l14 14M19 5L5 19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
        <nav aria-label="Kategoritë e menysë">
          <ul>
            <li>
              <Link href="/" aria-current={activeId ? undefined : "page"} onClick={close}>
                <Image src="/images/mark.webp" alt="" width={44} height={43} />
                Të gjitha
              </Link>
            </li>
            {menu.map(({ id, name, icon }) => (
              <li key={id}>
                <Link
                  href={`/${id}`}
                  aria-current={id === activeId ? "page" : undefined}
                  onClick={close}
                >
                  <CategoryEmblem icon={icon} />
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </>
  );
}
