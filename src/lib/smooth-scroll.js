import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Inertial wheel scrolling for the visitor pages. Touch stays native (syncTouch off),
// reduced-motion users keep the browser's default scroll.
export function startSmoothScroll() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  window.__lenis = new Lenis({
    autoRaf: true,
    lerp: 0.085, // lower = floatier; 0.1 is Lenis default
    wheelMultiplier: 0.9,
    anchors: { offset: -72 }, // matches html scroll-padding-top (4.5rem)
    allowNestedScroll: true, // modal bodies, terminal, swipe rows scroll themselves
    // while a modal holds the page, hand the wheel back to the browser so the
    // dialog's own scroll lock applies
    virtualScroll: () =>
      !document.body.hasAttribute("data-scroll-locked") &&
      !document.querySelector("dialog[open]"),
  });
}
