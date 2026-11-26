"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { IconType } from "react-icons";
import {
  SiAngular,
  SiDocker,
  SiGit,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiPrisma,
  SiRabbitmq,
  SiReact,
  SiSocketdotio,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import "./styles/TechStackSpotlight.css";

type LayerId = "all" | "frontend" | "backend" | "data";

interface TechItem {
  id: string;
  name: string;
  layer: Exclude<LayerId, "all">;
  layerLabel: string;
  summary: string;
  accent: string;
  icon: IconType;
  featured?: boolean;
  tag?: string;
}

const LAYERS: { id: LayerId; label: string }[] = [
  { id: "all", label: "Todo" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend & Microservicios" },
  { id: "data", label: "Datos & DevOps" },
];

const TECH_ITEMS: TechItem[] = [
  {
    id: "nextjs",
    name: "Next.js",
    layer: "frontend",
    layerLabel: "Frontend",
    summary: "App Router, SSR/SSG y plataformas SaaS multi-tenant.",
    accent: "#FAF9F6",
    icon: SiNextdotjs,
    featured: true,
    tag: "Core Stack",
  },
  {
    id: "react",
    name: "React",
    layer: "frontend",
    layerLabel: "Frontend",
    summary: "Interfaces reactivas, hooks personalizados y alto rendimiento.",
    accent: "#61DAFB",
    icon: SiReact,
  },
  {
    id: "typescript",
    name: "TypeScript",
    layer: "frontend",
    layerLabel: "Frontend",
    summary: "Tipado estricto extremo a extremo en frontend y backend.",
    accent: "#3178C6",
    icon: SiTypescript,
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    layer: "frontend",
    layerLabel: "Frontend",
    summary: "Sistemas de diseño rápidos, responsivos y consistentes.",
    accent: "#38BDF8",
    icon: SiTailwindcss,
  },
  {
    id: "angular",
    name: "Angular",
    layer: "frontend",
    layerLabel: "Frontend",
    summary: "Aplicaciones empresariales escalables bajo arquitecturas modulares.",
    accent: "#DD0031",
    icon: SiAngular,
  },
  {
    id: "nestjs",
    name: "NestJS",
    layer: "backend",
    layerLabel: "Backend & Microservicios",
    summary: "Arquitectura de microservicios desacoplados y APIs modulares.",
    accent: "#E0234E",
    icon: SiNestjs,
    featured: true,
    tag: "Microservicios",
  },
  {
    id: "rabbitmq",
    name: "RabbitMQ",
    layer: "backend",
    layerLabel: "Backend & Microservicios",
    summary: "Mensajería asíncrona y comunicación orientada a eventos entre servicios.",
    accent: "#FF6600",
    icon: SiRabbitmq,
  },
  {
    id: "websockets",
    name: "WebSockets",
    layer: "backend",
    layerLabel: "Backend & Microservicios",
    summary: "Sincronización bidireccional y eventos en tiempo real.",
    accent: "#D4BE98",
    icon: SiSocketdotio,
  },
  {
    id: "springboot",
    name: "Spring Boot",
    layer: "backend",
    layerLabel: "Backend & Microservicios",
    summary: "Servicios REST robustos en Java con seguridad OAuth y Swagger.",
    accent: "#6DB33F",
    icon: SiSpringboot,
  },
  {
    id: "prisma",
    name: "Prisma",
    layer: "data",
    layerLabel: "Datos & DevOps",
    summary: "Modelado de esquemas, migraciones y consultas tipadas sobre SQL.",
    accent: "#5A67D8",
    icon: SiPrisma,
  },
  {
    id: "docker",
    name: "Docker",
    layer: "data",
    layerLabel: "Datos & DevOps",
    summary: "Contenerización de microservicios y entornos reproducibles.",
    accent: "#2496ED",
    icon: SiDocker,
    featured: true,
    tag: "Infraestructura",
  },
  {
    id: "mysql",
    name: "MySQL",
    layer: "data",
    layerLabel: "Datos & DevOps",
    summary: "Diseño relacional, indexación y optimización de consultas.",
    accent: "#4479A1",
    icon: SiMysql,
  },
  {
    id: "git",
    name: "Git & CI/CD",
    layer: "data",
    layerLabel: "Datos & DevOps",
    summary: "Control de versiones, pipelines automatizados y despliegues continuos.",
    accent: "#F05032",
    icon: SiGit,
  },
];

const TechStackSpotlight = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const coordsRef = useRef({ x: 0, y: 0, dirty: false });

  const [activeLayer, setActiveLayer] = useState<LayerId>("all");
  const [selectedId, setSelectedId] = useState<string>("nextjs");

  const activeTech = useMemo(
    () => TECH_ITEMS.find((t) => t.id === selectedId) ?? TECH_ITEMS[0],
    [selectedId]
  );

  const focusedCount = useMemo(() => {
    if (activeLayer === "all") return TECH_ITEMS.length;
    return TECH_ITEMS.filter((item) => item.layer === activeLayer).length;
  }, [activeLayer]);

  const flushCoords = useCallback(() => {
    rafRef.current = 0;
    const stage = stageRef.current;
    if (!stage || !coordsRef.current.dirty) return;
    coordsRef.current.dirty = false;
    stage.style.setProperty("--mx", `${coordsRef.current.x}px`);
    stage.style.setProperty("--my", `${coordsRef.current.y}px`);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    coordsRef.current.x = e.clientX - rect.left;
    coordsRef.current.y = e.clientY - rect.top;
    coordsRef.current.dirty = true;
    stage.style.setProperty("--spot-opacity", "1");

    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(flushCoords);
    }
  };

  const handlePointerLeave = () => {
    stageRef.current?.style.setProperty("--spot-opacity", "0");
  };

  const focusSpotlightOnCard = (cardEl: HTMLElement | null, techId: string) => {
    setSelectedId(techId);
    const stage = stageRef.current;
    if (!stage || !cardEl) return;
    const stageRect = stage.getBoundingClientRect();
    const cardRect = cardEl.getBoundingClientRect();
    stage.style.setProperty(
      "--mx",
      `${cardRect.left - stageRect.left + cardRect.width / 2}px`
    );
    stage.style.setProperty(
      "--my",
      `${cardRect.top - stageRect.top + cardRect.height / 2}px`
    );
    stage.style.setProperty("--spot-opacity", "1");
  };

  const handleLayerChange = (layer: LayerId) => {
    setActiveLayer(layer);
    if (layer !== "all") {
      const firstInLayer = TECH_ITEMS.find((t) => t.layer === layer);
      if (firstInLayer) setSelectedId(firstInLayer.id);
    }
  };

  return (
    <div className="spotlight-wrapper">
      <div
        className="spotlight-filters"
        role="tablist"
        aria-label="Filtrar tecnologías por capa"
      >
        {LAYERS.map((layer) => {
          const isSelected = activeLayer === layer.id;
          return (
            <button
              key={layer.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`spotlight-filter-btn ${isSelected ? "is-active" : ""}`}
              onClick={() => handleLayerChange(layer.id)}
              data-cursor="disable"
            >
              {layer.label}
            </button>
          );
        })}
      </div>

      <div
        ref={stageRef}
        className="spotlight-stage"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        {/* Retícula arquitectónica revelada únicamente bajo el haz del spotlight */}
        <div className="spotlight-blueprint-mask" aria-hidden="true"></div>

        {/* Cuadrícula Bento 4x4 con bordes de proximidad */}
        <div className="spotlight-bento-grid">
          {TECH_ITEMS.map((tech) => {
            const Icon = tech.icon;
            const isInFocus = activeLayer === "all" || tech.layer === activeLayer;
            const isDimmed = activeLayer !== "all" && !isInFocus;
            const isHighlighted = activeLayer !== "all" && isInFocus;
            const isSelected = selectedId === tech.id;

            return (
              <button
                key={tech.id}
                type="button"
                className={[
                  "spotlight-card",
                  tech.featured ? "is-featured" : "",
                  isDimmed ? "is-dimmed" : "",
                  isHighlighted ? "is-layer-focus" : "",
                  isSelected ? "is-selected" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                style={{ "--card-accent": tech.accent } as React.CSSProperties}
                onMouseEnter={() => setSelectedId(tech.id)}
                onFocus={(e) => focusSpotlightOnCard(e.currentTarget, tech.id)}
                onClick={(e) => focusSpotlightOnCard(e.currentTarget, tech.id)}
              >
                <span className="spotlight-card-glow" aria-hidden="true"></span>

                <div className="spotlight-card-top">
                  <span className="spotlight-icon-box" aria-hidden="true">
                    <Icon />
                  </span>
                  {tech.tag && <span className="spotlight-tag">{tech.tag}</span>}
                </div>

                <div className="spotlight-card-body">
                  <div className="spotlight-card-heading">
                    <h3>{tech.name}</h3>
                    <span className="spotlight-layer-chip">{tech.layerLabel}</span>
                  </div>
                  <p>{tech.summary}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Barra HUD de telemetría en vivo */}
        <div className="spotlight-hud" aria-live="polite">
          <div className="spotlight-hud-left">
            <span className="spotlight-hud-dot" aria-hidden="true"></span>
            <span className="spotlight-hud-name">{activeTech.name}</span>
            <span className="spotlight-hud-sep">/</span>
            <span className="spotlight-hud-layer">{activeTech.layerLabel}</span>
            <span className="spotlight-hud-desc">— {activeTech.summary}</span>
          </div>
          <div className="spotlight-hud-count">
            {String(focusedCount).padStart(2, "0")} /{" "}
            {String(TECH_ITEMS.length).padStart(2, "0")} EN FOCO
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechStackSpotlight;
