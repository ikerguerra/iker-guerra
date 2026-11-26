"use client";

import { lazy, Suspense, useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TechStackSpotlight from "./TechStackSpotlight";
import "./styles/TechStackSpotlight.css";

const TechStack3D = lazy(() => import("./TechStack"));

interface TechStackSectionProps {
  isDesktopView: boolean;
}

const TechStackSection = ({ isDesktopView }: TechStackSectionProps) => {
  const [mode, setMode] = useState<"spotlight" | "3d">("spotlight");

  const activeMode = isDesktopView ? mode : "spotlight";

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(rafId);
  }, [activeMode]);

  return (
    <section className="techstack-section" id="techstack">
      <div className="techstack-header">
        <div>
          <p className="techstack-eyebrow">{"// Stack Tecnológico"}</p>
          <h2 className="techstack-title">
            MI <span>TECHSTACK</span>
          </h2>
        </div>

        {isDesktopView && (
          <div
            className="techstack-toggle"
            data-mode={activeMode}
            role="group"
            aria-label="Cambiar visualización de tecnologías"
          >
            <span className="techstack-toggle-thumb" aria-hidden="true"></span>
            <button
              type="button"
              className={`techstack-toggle-btn ${
                activeMode === "spotlight" ? "is-active" : ""
              }`}
              onClick={() => setMode("spotlight")}
              aria-pressed={activeMode === "spotlight"}
              data-cursor="disable"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
              </svg>
              Spotlight
            </button>
            <button
              type="button"
              className={`techstack-toggle-btn ${
                activeMode === "3d" ? "is-active" : ""
              }`}
              onClick={() => setMode("3d")}
              aria-pressed={activeMode === "3d"}
              data-cursor="disable"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                <line x1="12" y1="22.08" x2="12" y2="12" />
              </svg>
              3D Físicas
            </button>
          </div>
        )}
      </div>

      {activeMode === "3d" ? (
        <Suspense
          fallback={
            <div className="techstack-3d-loader">
              Cargando entorno 3D interactivo...
            </div>
          }
        >
          <TechStack3D hideTitle />
        </Suspense>
      ) : (
        <TechStackSpotlight />
      )}
    </section>
  );
};

export default TechStackSection;
