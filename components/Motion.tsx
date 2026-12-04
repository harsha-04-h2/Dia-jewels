'use client';
import { useEffect, useRef, useSyncExternalStore, ReactNode } from 'react';
import { motion } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';
const subscribeReducedMotion = (callback: () => void) => {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener('change', callback);
  return () => query.removeEventListener('change', callback);
};
// The server and first hydration render must agree. CSS honors the preference
// immediately; the live snapshot updates animation behavior after hydration.
export function useReducedMotion() {
  return useSyncExternalStore(subscribeReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches, () => false);
}

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, anchors: { offset: -112 } });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);
  return null;
}
export function Reveal({children, className = '', delay = 0}: {children: ReactNode; className?: string; delay?: number}) {
  const reduce = useReducedMotion();
  return <motion.div className={`reveal ${className}`} initial={reduce ? false : {opacity: 0, y: 28}} whileInView={{opacity: 1, y: 0}} viewport={{once: true, amount: 0.12}} transition={{duration: reduce ? 0 : .8, delay: reduce ? 0 : delay, ease: [.22,1,.36,1]}}>{children}</motion.div>;
}
export function Magnetic({children}: {children: ReactNode}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  return <span ref={ref} className="magnetic" onMouseMove={event => {
    if (reduce || !ref.current) return;
    const box = ref.current.getBoundingClientRect();
    ref.current.style.transform = `translate(${(event.clientX - box.left - box.width / 2) * .07}px, ${(event.clientY - box.top - box.height / 2) * .1}px)`;
  }} onMouseLeave={() => {if (ref.current) ref.current.style.transform = 'translate(0,0)';}}>{children}</span>;
}
