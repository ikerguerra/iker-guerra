import {
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { useEffect } from "react";
import { trackEvent, trackSocialClick } from "../utils/gtag";
import HoverLinks from "./HoverLinks";

const SocialIcons = () => {
  useEffect(() => {
    const social = document.getElementById("social");
    if (!social) return;

    const cleanups: (() => void)[] = [];

    social.querySelectorAll("span").forEach((item) => {
      const elem = item as HTMLElement;
      const link = elem.querySelector("a") as HTMLElement | null;
      if (!link) return;

      let targetX = 0;
      let targetY = 0;
      let currentX = 0;
      let currentY = 0;
      let rafId = 0;
      let running = false;

      const updatePosition = () => {
        const dx = targetX - currentX;
        const dy = targetY - currentY;

        if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
          currentX = targetX;
          currentY = targetY;
          link.style.setProperty("--siX", `${currentX.toFixed(2)}px`);
          link.style.setProperty("--siY", `${currentY.toFixed(2)}px`);
          running = false;
          return;
        }

        currentX += dx * 0.15;
        currentY += dy * 0.15;
        link.style.setProperty("--siX", `${currentX.toFixed(2)}px`);
        link.style.setProperty("--siY", `${currentY.toFixed(2)}px`);
        rafId = requestAnimationFrame(updatePosition);
      };

      const startRaf = () => {
        if (!running) {
          running = true;
          rafId = requestAnimationFrame(updatePosition);
        }
      };

      const onMouseMove = (e: MouseEvent) => {
        const rect = elem.getBoundingClientRect();
        const offsetX = e.clientX - rect.left - rect.width / 2;
        const offsetY = e.clientY - rect.top - rect.height / 2;
        targetX = Math.max(-14, Math.min(14, offsetX * 0.55));
        targetY = Math.max(-14, Math.min(14, offsetY * 0.55));
        startRaf();
      };

      const onMouseLeave = () => {
        targetX = 0;
        targetY = 0;
        startRaf();
      };

      elem.addEventListener("mousemove", onMouseMove, { passive: true });
      elem.addEventListener("mouseleave", onMouseLeave, { passive: true });

      cleanups.push(() => {
        cancelAnimationFrame(rafId);
        elem.removeEventListener("mousemove", onMouseMove);
        elem.removeEventListener("mouseleave", onMouseLeave);
      });
    });

    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        <span>
          <a
            href="https://github.com/ikerguerra"
            target="_blank"
            aria-label="Github de Iker Guerra"
            onClick={() => trackSocialClick("github", "https://github.com/ikerguerra")}
          >
            <FaGithub />
          </a>
        </span>
        <span>
          <a
            href="https://www.linkedin.com/in/iker-guerra-mielgo"
            target="_blank"
            aria-label="LinkedIn de Iker Guerra"
            onClick={() => trackSocialClick("linkedin", "https://www.linkedin.com/in/iker-guerra-mielgo")}
          >
            <FaLinkedinIn />
          </a>
        </span>
      </div>
      <a
        className="resume-button"
        href="/CVIkerGuerraMielgo.pdf"
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("download_cv", { file_name: "CVIkerGuerraMielgo.pdf" })}
      >
        <div className="resume-content-wrapper">
          <HoverLinks text="CURRICULUM" />
        </div>
        <span>
          <TbNotes />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;
