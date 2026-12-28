"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { footerNote, phone, type Category, type Dish } from "@/data/menu";
import { BackIcon } from "./BackIcon";
import { CategoryDrawer } from "./CategoryDrawer";
import { CategoryEmblem } from "./CategoryEmblem";
import { DishDetail } from "./DishDetail";
import { DishPrice } from "./DishPrice";
import { Photo } from "./Photo";

interface MenuViewProps {
  menu: Category[];
  /** Show only this category. Without it, the whole menu is shown. */
  filterId?: string;
}

interface OpenDish {
  dish: Dish;
  categoryName: string;
  layoutId: string;
}

export function MenuView({ menu, filterId }: MenuViewProps) {
  const [open, setOpen] = useState<OpenDish | null>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const welcomeRef = useRef<HTMLHeadingElement>(null);
  const [barOverPhoto, setBarOverPhoto] = useState(true);
  const isOpen = open !== null;
  const solidBar = filterId !== undefined || !barOverPhoto;
  const CategoryHeading = filterId ? "h1" : "h2";
  const visible = filterId ? menu.filter(({ id }) => id === filterId) : menu;

  // Over the photo the bar is see-through. It turns solid just before the
  // welcome text scrolls up to it, so the text never runs behind the logo.
  useEffect(() => {
    if (!welcomeRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry) setBarOverPhoto(entry.boundingClientRect.top >= (entry.rootBounds?.top ?? 0));
      },
      { rootMargin: "-112px 0px 0px", threshold: [0, 0.98] },
    );
    observer.observe(welcomeRef.current);
    return () => observer.disconnect();
  }, []);

  // The phone's own back button closes the dish and returns to the list.
  useEffect(() => {
    const onPopState = () => setOpen(null);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const root = document.documentElement;
    root.classList.add("locked");
    return () => {
      root.classList.remove("locked");
      trigger.current?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  const closeDish = useCallback(() => window.history.back(), []);

  return (
    <MotionConfig reducedMotion="user">
      <div inert={isOpen}>
        <div className="topbar" data-solid={solidBar}>
          <Link href="/" className="topbar-logo">
            <Image
              src="/images/logo.webp"
              alt="VPD Restaurant"
              width={325}
              height={480}
              sizes="48px"
              loading="eager"
            />
          </Link>
          {filterId && (
            <Link href="/" className="back-button">
              <BackIcon />
              Kthehu
            </Link>
          )}
          <CategoryDrawer menu={menu} activeId={filterId} />
        </div>

        {!filterId && (
          <div className="hero">
            <div className="hero-photo">
              <Photo src="/images/restaurant-tables.webp" alt="" sizes="100vw" preload />
            </div>
            <div className="welcome">
              <h1 ref={welcomeRef}>
                Mirësevini <span>në VPD Restaurant</span>
              </h1>
              <p>Shfletoni menynë dhe zgjidhni shijen tuaj.</p>
            </div>
          </div>
        )}

        <main className="menu">
          {visible.map((category) => (
            <section key={category.id} className="category" aria-labelledby={category.id}>
              <header className="category-title">
                <CategoryEmblem icon={category.icon} />
                <CategoryHeading id={category.id}>{category.name}</CategoryHeading>
              </header>

              {category.note && <p className="category-note">{category.note}</p>}

              {category.dishes.length === 0 && (
                <p className="category-empty">Pyesni kamarierin për ofertën e sotme.</p>
              )}

              <ul className="dishes">
                {category.dishes.map((dish, index) => {
                  const layoutId = `${filterId ?? "all"}-${category.id}-${index}`;
                  const content = (
                    <>
                      {dish.image && (
                        <motion.span className="dish-photo" layoutId={layoutId}>
                          <Photo src={dish.image} alt="" sizes="96px" />
                        </motion.span>
                      )}
                      <span className="dish-text">
                        <span className="dish-name">{dish.name}</span>
                        {dish.description && (
                          <span className="dish-description">{dish.description}</span>
                        )}
                      </span>
                      <DishPrice price={dish.price} />
                    </>
                  );

                  return (
                    <li key={layoutId}>
                      {dish.image || dish.details ? (
                        <button
                          type="button"
                          className="dish"
                          onClick={(event) => {
                            trigger.current = event.currentTarget;
                            window.history.pushState(null, "");
                            setOpen({ dish, categoryName: category.name, layoutId });
                          }}
                        >
                          {content}
                        </button>
                      ) : (
                        <div className="dish">{content}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </main>

        <footer>
          {filterId && (
            <Link href="/" className="back-button">
              <BackIcon />
              Të gjitha kategoritë
            </Link>
          )}
          <p>{footerNote}</p>
          {phone && (
            <a className="footer-phone" href={`tel:${phone.replace(/[^+\d]/g, "")}`}>
              {phone}
            </a>
          )}
          <p className="copyright">
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> VPD Restaurant. Të
            gjitha të drejtat e rezervuara.
          </p>
        </footer>
      </div>

      <AnimatePresence>
        {open && <DishDetail key={open.layoutId} {...open} onClose={closeDish} />}
      </AnimatePresence>
    </MotionConfig>
  );
}
