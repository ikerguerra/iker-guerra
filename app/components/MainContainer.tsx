"use client";

import { lazy, PropsWithChildren, Suspense, useEffect, useState } from "react";
import About from "./About";
const Career = lazy(() => import("./Career"));
const Contact = lazy(() => import("./Contact"));
import Cursor from "./Cursor";
import Landing from "./Landing";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import WhatIDo from "./WhatIDo";
const Work = lazy(() => import("./Work"));
import setSplitText from "./utils/splitText";
import TechStackSection from "./TechStackSection";

const MainContainer = ({ children }: PropsWithChildren) => {
  const [isDesktopView, setIsDesktopView] = useState<boolean>(false);

  useEffect(() => {
    let resizeTimer: ReturnType<typeof setTimeout>;

    const initLayoutAndTimelines = () => {
      setIsDesktopView(window.innerWidth > 1024);
      setSplitText();
      import("./utils/GsapScroll").then((module) => {
        module.setCharTimeline();
        module.setAllTimeline();
      });
    };

    const resizeHandler = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(initLayoutAndTimelines, 150);
    };

    initLayoutAndTimelines();
    window.addEventListener("resize", resizeHandler, { passive: true });

    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", resizeHandler);
    };
  }, []);

  useEffect(() => {
    if (sessionStorage.getItem("hasLoadedInitial")) {
      import("./utils/initialFX").then((module) => {
        module.bypassFX();
      });
    }
  }, []);

  return (
    <div className="container-main">
      <Cursor />
      <Navbar />
      <SocialIcons />
      <div className="container-main">
        <Landing>{children}</Landing>
        <About />
        <WhatIDo />
        <Suspense fallback={<div style={{ minHeight: "100vh" }}></div>}>
          <Career />
          <Work />
          <TechStackSection isDesktopView={isDesktopView} />
          <Contact />
        </Suspense>
      </div>
    </div>
  );
};

export default MainContainer;
