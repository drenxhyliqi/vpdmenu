"use client";

import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import type { Dish } from "@/data/menu";
import { BackIcon } from "./BackIcon";
import { DishPrice } from "./DishPrice";
import { Photo } from "./Photo";

interface DishDetailProps {
  dish: Dish;
  categoryName: string;
  layoutId: string;
  onClose: () => void;
}

export function DishDetail({ dish, categoryName, layoutId, onClose }: DishDetailProps) {
  const detailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    detailRef.current?.focus({ preventScroll: true });
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <motion.div
      ref={detailRef}
      className="detail"
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-title"
      layoutRoot
      initial={{ backgroundColor: "rgba(8, 11, 10, 0)" }}
      animate={{ backgroundColor: "rgba(8, 11, 10, 1)" }}
      exit={{ backgroundColor: "rgba(8, 11, 10, 0)" }}
      transition={{ duration: 0.3 }}
    >
      <button type="button" className="back-button detail-back" onClick={onClose}>
        <BackIcon />
        Kthehu
      </button>

      <div className="detail-inner">
        <motion.div
          className="detail-photo"
          layoutId={layoutId}
          transition={{ type: "spring", stiffness: 300, damping: 34 }}
        >
          <Photo src={dish.image} alt={dish.name} sizes="(min-width: 900px) 50vw, 100vw" />
        </motion.div>

        <motion.div
          className="detail-body"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.12, duration: 0.4 } }}
          exit={{ opacity: 0, y: 16, transition: { duration: 0.15 } }}
        >
          <p className="detail-category">{categoryName}</p>
          <h1 id="dish-title">{dish.name}</h1>
          <p className="detail-price">
            <DishPrice price={dish.price} />
          </p>
          {dish.description && <p className="detail-description">{dish.description}</p>}
          {dish.details && (
            <dl className="facts">
              {Object.entries(dish.details).map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}
