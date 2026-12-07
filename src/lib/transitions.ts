import type { TransitionDirectionalAnimations } from "astro";

// Keyframes live in src/styles/global.scss: view-transition pseudo-elements are document-level,
// so component-scoped keyframes would not reach them.
const leave = { duration: "180ms", easing: "cubic-bezier(0.4, 0, 1, 1)", fillMode: "both" };
const enter = { duration: "380ms", delay: "60ms", easing: "cubic-bezier(0.22, 1, 0.36, 1)", fillMode: "both" };

// Going forward the new page rises into place; going back it drops in from above.
export const pageTransition: TransitionDirectionalAnimations = {
  forwards: {
    old: { name: "vt-leave-up", ...leave },
    new: { name: "vt-enter-up", ...enter },
  },
  backwards: {
    old: { name: "vt-leave-down", ...leave },
    new: { name: "vt-enter-down", ...enter },
  },
};
