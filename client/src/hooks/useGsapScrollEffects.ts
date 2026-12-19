import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

export function useGsapScrollEffects() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Subtle scroll progress hairline attached to sticky header
      gsap.fromTo(
        ".header-scroll-progress",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.15,
          },
        }
      );

      // Gentle scrub drift on the hero background wash
      gsap.to(".hero-bg-wash", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Services section heading + slight lead parallax
      gsap.from(".services-header > div, .services-header > p", {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "#services",
          start: "top 82%",
          once: true,
        },
      });

      // Portfolio header + note bar (leave individual card layout to Framer Motion)
      gsap.from("#work .portfolio-header", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "#work",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from("#work .portfolio-note-bar", {
        y: 20,
        opacity: 0,
        duration: 0.65,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "#work .portfolio-note-bar",
          start: "top 90%",
          once: true,
        },
      });

      // About portrait gentle vertical parallax while scrolling past
      gsap.to(".about-portrait-frame", {
        y: -26,
        ease: "none",
        scrollTrigger: {
          trigger: "#about",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      // Staggered identity chips & strengths
      gsap.from(".about-chips .identity-chip", {
        scale: 0.9,
        y: 14,
        opacity: 0,
        duration: 0.5,
        stagger: 0.07,
        ease: "back.out(1.4)",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".about-chips",
          start: "top 88%",
          once: true,
        },
      });

      gsap.from(".strengths-grid .strength-card", {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".strengths-grid",
          start: "top 86%",
          once: true,
        },
      });

      // Process timeline step stagger + sweep accent line
      gsap.from(".process-timeline .process-step", {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.11,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "#process .process-band",
          start: "top 80%",
          once: true,
        },
      });

      // Contact direct cards slide-in stagger
      gsap.from(".contact-direct-list .contact-direct-card", {
        x: -22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "#contact .contact-direct-list",
          start: "top 86%",
          once: true,
        },
      });

      // Bold footer reveal
      gsap.from(".site-footer .footer-reveal", {
        y: 24,
        opacity: 0,
        duration: 0.68,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".site-footer",
          start: "top 92%",
          once: true,
        },
      });
    });

    return () => {
      mm.revert();
    };
  }, []);
}
