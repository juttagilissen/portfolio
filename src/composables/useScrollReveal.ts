import { onMounted, onBeforeUnmount } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useScrollReveal() {
  let context: ReturnType<typeof gsap.context> | undefined;

  onMounted(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) return;

    context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          y: 24,
          duration: 0.7,
          ease: "power2.out",

          scrollTrigger: {
            trigger: element,
            start: "top 92%",
            toggleActions: "play none none reset",
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        gsap.from(Array.from(group.children), {
          opacity: 0,
          y: 16,
          duration: 0.5,
          stagger: 0.06,
          ease: "power2.out",

          scrollTrigger: {
            trigger: group,
            start: "top 92%",
            toggleActions: "play none none reset",
          },
        });
      });
    });
  });

  onBeforeUnmount(() => {
    context?.revert();
  });
}
