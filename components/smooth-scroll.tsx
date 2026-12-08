"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

let registered = false;

function registerGsap() {
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
    registered = true;
  }
}

export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    registerGsap();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    function scrollToTarget(target: Element) {
      if (reduced.matches) {
        target.scrollIntoView();
        return;
      }

      gsap.to(window, {
        duration: 0.9,
        ease: "power3.inOut",
        scrollTo: { y: target, offsetY: 84 },
      });
    }

    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as Element | null)?.closest?.('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      let target: Element | null = null;
      try {
        target = document.querySelector(href);
      } catch {
        return;
      }
      if (!target) return;

      event.preventDefault();
      scrollToTarget(target);
      window.history.replaceState(null, "", href);
    }

    document.addEventListener("click", onClick);

    // Smooth-scroll to a section when landing on a URL that already has a hash.
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== "#") {
      let target: Element | null = null;
      try {
        target = document.querySelector(initialHash);
      } catch {
        target = null;
      }
      if (target) {
        requestAnimationFrame(() => scrollToTarget(target as Element));
      }
    }

    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("load", onLoad);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}
