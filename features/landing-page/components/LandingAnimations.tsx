"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface LandingAnimationsProps {
    children: ReactNode;
}

/** Orchestrates GSAP entrance and ScrollTrigger reveal animations for the landing page. */
export function LandingAnimations({ children }: LandingAnimationsProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const root = containerRef.current;
        if (!root) return;

        const mm = gsap.matchMedia(root);

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const revealOnScroll = (
                target: string,
                trigger: string,
                vars?: gsap.TweenVars,
                start = "top 84%"
            ) => {
                gsap.from(target, {
                    y: 26,
                    opacity: 0,
                    duration: 0.7,
                    ease: "power3.out",
                    clearProps: "transform,opacity",
                    ...vars,
                    scrollTrigger: { trigger, start, once: true },
                });
            };

            const batchReveal = (
                selector: string,
                fromVars: gsap.TweenVars,
                toVars: gsap.TweenVars,
                start = "top 86%"
            ) => {
                const elements = root.querySelectorAll(selector);
                if (elements.length === 0) return;

                gsap.set(elements, fromVars);
                ScrollTrigger.batch(elements, {
                    start,
                    once: true,
                    onEnter: (batch) =>
                        gsap.to(batch, {
                            ...toVars,
                            overwrite: true,
                            clearProps: "transform,opacity",
                        }),
                });
            };

            // Hero entrance timeline (above the fold)
            const heroTl = gsap.timeline();

            heroTl
                .from("[data-anim='hero-item']", {
                    y: 24,
                    opacity: 0,
                    duration: 0.7,
                    stagger: 0.09,
                    ease: "power3.out",
                    clearProps: "transform,opacity",
                })
                .from(
                    "[data-anim='hero-card']",
                    {
                        y: 30,
                        scale: 0.97,
                        opacity: 0,
                        duration: 0.75,
                        ease: "power3.out",
                        clearProps: "transform,opacity",
                    },
                    "-=0.45"
                )
                .from(
                    "[data-anim='hero-chat']",
                    {
                        x: 18,
                        opacity: 0,
                        duration: 0.45,
                        ease: "power2.out",
                        clearProps: "transform,opacity",
                    },
                    "-=0.35"
                )
                .from(
                    "[data-anim='hero-arrow']",
                    {
                        y: -8,
                        opacity: 0,
                        duration: 0.4,
                        ease: "power2.out",
                        clearProps: "transform,opacity",
                    },
                    "-=0.2"
                )
                .from(
                    "[data-anim='hero-result']",
                    {
                        y: 16,
                        scale: 0.96,
                        opacity: 0,
                        duration: 0.5,
                        stagger: 0.12,
                        ease: "power3.out",
                        clearProps: "transform,opacity",
                    },
                    "-=0.15"
                );

            gsap.to("[data-anim='hero-arrow-icon']", {
                y: 3,
                duration: 1.1,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });

            // 01 / Before-After section
            revealOnScroll("[data-anim='ba-header']", "#before-after");
            revealOnScroll(
                "[data-anim='ba-before'], [data-anim='ba-after']",
                "[data-anim='ba-before']",
                { y: 28, duration: 0.75, stagger: 0.14 }
            );
            revealOnScroll(
                "[data-anim='ba-row']",
                "[data-anim='ba-after']",
                { x: -14, y: 0, duration: 0.45, stagger: 0.08, delay: 0.2, ease: "power2.out" }
            );

            // 02 / How It Works section
            revealOnScroll("[data-anim='hiw-header']", "#how-it-works");
            batchReveal(
                "[data-anim='hiw-step']",
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.7, stagger: 0.14, ease: "power3.out" }
            );

            // 03 / Features Bento section
            revealOnScroll("[data-anim='feat-header']", "#features");
            batchReveal(
                "[data-anim='feat-card']",
                { y: 32, scale: 0.98, opacity: 0 },
                { y: 0, scale: 1, opacity: 1, duration: 0.7, stagger: 0.12, ease: "power3.out" }
            );

            // 04 / Privacy section
            revealOnScroll("[data-anim='privacy-header']", "#privacy");
            revealOnScroll(
                "[data-anim='privacy-item']",
                "#privacy",
                { y: 22, duration: 0.65, stagger: 0.12 },
                "top 80%"
            );
            revealOnScroll(
                "[data-anim='privacy-divider']",
                "[data-anim='privacy-divider']",
                {
                    y: 0,
                    opacity: 1,
                    scaleX: 0,
                    transformOrigin: "left center",
                    duration: 0.7,
                    delay: 0.15,
                    ease: "power2.out",
                    clearProps: "transform",
                },
                "top 88%"
            );

            // 05 / FAQ section
            revealOnScroll("[data-anim='faq-header']", "#faq");
            revealOnScroll(
                "[data-anim='faq-item']",
                "[data-anim='faq-item']",
                { y: 18, duration: 0.5, stagger: 0.08, ease: "power2.out" },
                "top 86%"
            );

            // Final CTA section
            revealOnScroll("[data-anim='cta-left']", "#cta", { y: 28, duration: 0.75 });
            revealOnScroll("[data-anim='cta-right']", "#cta", { y: 24, duration: 0.75, delay: 0.12 });
        });

        let cancelled = false;
        document.fonts?.ready.then(() => {
            if (!cancelled) ScrollTrigger.refresh();
        });

        return () => {
            cancelled = true;
            mm.revert();
        };
    }, []);

    return <div ref={containerRef}>{children}</div>;
}
