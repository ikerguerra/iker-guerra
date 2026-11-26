"use client";

import { memo, useRef } from "react";
import { LazyMotion, domAnimation, m } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./styles/Career.css";

gsap.registerPlugin(ScrollTrigger);

interface CareerExperience {
  year: string;
  role: string;
  company: string;
  description: string;
}

const CAREER_DATA: CareerExperience[] = [
  // {
  //   year: "2018",
  //   role: "Grado Superior en DAM",
  //   company: "IES Número 1",
  //   description: "Formación especializada en arquitectura de software multiplataforma y lógica de programación avanzada. Capacitado en el diseño de interfaces interactivas, seguridad de aplicaciones y optimización de bases de datos para diversos sistemas operativos.",
  // },
  {
    year: "2021",
    role: "Formación en Centros de Trabajo",
    company: "Samoa Industrial S.L.",
    description: "Experiencia inicial en entornos de programación profesional, aprendiendo buenas prácticas, flujos de trabajo y herramientas clave utilizadas en proyectos reales.",
  },
  {
    year: "2022",
    role: "Desarrollador Java",
    company: "Intermark I.T.",
    description: "Desarrollo y mantenimiento de aplicaciones empresariales utilizando Java (Spring Boot), Angular y Bootstrap. Implementación de soluciones escalables bajo metodologías ágiles (Jira/Bitbucket).",
  },
  // {
  //   year: "2025",
  //   role: "CP en Desarrollo de Aplicaciones Web",
  //   company: "Dicampus",
  //   description: "Enfocado en tecnologías web modernas y administración de servidores. Experto en el despliegue de infraestructuras web escalables, seguridad proactiva en servicios y gestión integral del ciclo de vida de aplicaciones en red.",
  // },
  {
    year: "2025",
    role: "Desarrollador Full Stack",
    company: "Eterna Diagnostics (Startup)",
    description: "Desarrollo y evolución de webapp corporativa multi-tenant con NextJS y React. Gestión de bases de datos MySQL, automatización de despliegues (CI/CD) y coordinación de equipo remoto para optimizar procesos y reducir deuda técnica.",
  },
  {
    year: "2026",
    role: "Desarrollador Full Stack",
    company: "Grupo Ocho Caños",
    description: "Implementación de webapp basada en arquitectura de microservicios con NestJS y NextJS. Integración de mensajería asíncrona con RabbitMQ, comunicación en tiempo real vía WebSockets, persistencia con Prisma (MySQL) y contenerización con Docker.",
  },
];

const CareerItem = memo(({ experience, index }: { experience: CareerExperience; index: number }) => (
  <m.div
    className="career-info-box"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
  >
    <div className="career-info-in">
      <div className="career-role">
        <h4>{experience.role}</h4>
        <h5>{experience.company}</h5>
      </div>
      <h3>{experience.year}</h3>
    </div>
    <p>{experience.description}</p>
  </m.div>
));

CareerItem.displayName = "CareerItem";

const Career = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineLineRef = useRef<HTMLDivElement>(null);
  const dotTrackRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const isDesktop = window.innerWidth > 1024;
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 30%",
        end: "100% center",
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });

    tl.fromTo(
      timelineLineRef.current,
      { scaleY: 0.1, opacity: 0 },
      { scaleY: 1, opacity: 1, duration: 0.5, ease: "none" },
      0
    )
      .fromTo(
        dotTrackRef.current,
        { yPercent: -90, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.5, ease: "none" },
        0
      )
      .fromTo(
        ".career-dot-glow",
        { animationIterationCount: "infinite" },
        { animationIterationCount: "1", delay: 0.3, duration: 0.1 },
        0
      );

    if (isDesktop) {
      tl.fromTo(
        containerRef.current,
        { y: 0 },
        { y: "20%", duration: 0.5, delay: 0.2 },
        0
      );
    }
  }, { scope: containerRef });

  return (
    <LazyMotion features={domAnimation}>
      <div className="career-section section-container" ref={containerRef}>
        <div className="career-container">
          <m.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Mi carrera <span>&</span>
            <br /> experiencia
          </m.h2>
          <div className="career-info">
            <div className="career-timeline">
              <div className="career-timeline-line" ref={timelineLineRef}></div>
              <div className="career-dot-track" ref={dotTrackRef}>
                <div className="career-dot">
                  <span className="career-dot-glow"></span>
                </div>
              </div>
            </div>
            {CAREER_DATA.map((exp, index) => (
              <CareerItem key={`${exp.company}-${index}`} experience={exp} index={index} />
            ))}
          </div>
        </div>
      </div>
    </LazyMotion>
  );
};

export default Career;
