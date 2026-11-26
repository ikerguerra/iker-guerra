"use client";

import { useEffect, useRef } from "react";
import "./styles/Cursor.css";

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || !window.matchMedia("(pointer: fine)").matches) return;

    let hover = false;
    let rafId = 0;
    let isRunning = false;
    let activeTarget: HTMLElement | null = null;

    const mousePos = { x: -100, y: -100 };
    const cursorPos = { x: -100, y: -100 };

    const loop = () => {
      if (hover) {
        isRunning = false;
        return;
      }

      const dx = mousePos.x - cursorPos.x;
      const dy = mousePos.y - cursorPos.y;

      if (Math.abs(dx) < 0.15 && Math.abs(dy) < 0.15) {
        cursorPos.x = mousePos.x;
        cursorPos.y = mousePos.y;
        cursor.style.transform = `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0)`;
        isRunning = false;
        return;
      }

      cursorPos.x += dx / 6;
      cursorPos.y += dy / 6;
      cursor.style.transform = `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0)`;
      rafId = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (!isRunning && !hover) {
        isRunning = true;
        rafId = requestAnimationFrame(loop);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.x = e.clientX;
      mousePos.y = e.clientY;
      startLoop();
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest("[data-cursor]") as HTMLElement | null;
      if (!target || target === activeTarget) return;

      activeTarget = target;
      const cursorType = target.dataset.cursor;

      if (cursorType === "icons") {
        const rect = target.getBoundingClientRect();
        hover = true;
        cursor.classList.add("cursor-icons");
        cursor.classList.remove("cursor-disable");
        cursorPos.x = rect.left;
        cursorPos.y = rect.top;
        cursor.style.transform = `translate3d(${rect.left}px, ${rect.top}px, 0)`;
        cursor.style.setProperty("--cursorH", `${rect.height}px`);
      } else if (cursorType === "disable") {
        cursor.classList.add("cursor-disable");
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      if (!activeTarget) return;
      const related = (e.relatedTarget as HTMLElement | null)?.closest("[data-cursor]") as HTMLElement | null;
      if (related === activeTarget) return;

      activeTarget = null;
      hover = false;
      cursor.classList.remove("cursor-disable", "cursor-icons");
      if (!related) {
        startLoop();
      }
    };

    document.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.addEventListener("mouseout", handleMouseOut, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
    };
  }, []);

  return <div className="cursor-main" ref={cursorRef}></div>;
};

export default Cursor;
