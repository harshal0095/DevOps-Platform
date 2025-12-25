
import { gsap } from 'gsap';

export const fadeInUp = (element: HTMLElement | null, delay: number = 0) => {
  if (!element) return;
  gsap.fromTo(
    element,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.6, delay, ease: 'power2.out' }
  );
};

export const staggerFadeIn = (elements: HTMLElement[], delay: number = 0) => {
  if (!elements.length) return;
  gsap.fromTo(
    elements,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, delay, ease: 'power2.out' }
  );
};

export const sidebarTransition = (element: HTMLElement | null, collapsed: boolean) => {
  if (!element) return;
  gsap.to(element, {
    width: collapsed ? 80 : 260,
    duration: 0.4,
    ease: 'power3.inOut'
  });
};
