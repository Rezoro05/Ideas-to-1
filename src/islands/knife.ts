/** The Who I am multi-tool: opens tool by tool when it first scrolls into view; pointing at it or tapping it folds it and opens it again. */
export type KnifeEl = { classList: { add(c: string): void; remove(c: string): void }; addEventListener(type: string, cb: () => void): void };
type Later = (cb: () => void, ms: number) => unknown;
/** Calls back once, the first time the element is properly on screen. */
export type WhenSeen = (cb: () => void) => void;

/** Keep in step with the .multitool rules in site.css: how long folding and the whole opening take. */
export const FOLD_MS = 620;
export const OPEN_MS = 3600;

export function startKnife(opts: { root: KnifeEl | null; reducedMotion: boolean; whenSeen: WhenSeen; later?: Later }): void {
  const { root, reducedMotion, whenSeen, later = setTimeout } = opts;
  if (!root || reducedMotion) return; // it ships open
  let busy = true; // folded and waiting to be seen, or moving
  const open = () => {
    root.classList.remove("folded");
    root.classList.add("opening");
    later(() => { root.classList.remove("opening"); busy = false; }, OPEN_MS);
  };
  const replay = () => {
    if (busy) return; // never restart halfway: that is what made it jump
    busy = true;
    root.classList.add("folded");
    later(open, FOLD_MS);
  };
  root.classList.add("folded");
  whenSeen(open);
  root.addEventListener("pointerenter", replay);
  root.addEventListener("click", replay);
}

export const whenOnScreen = (el: Element | null, share = 0.55): WhenSeen => (cb) => {
  if (!el || !("IntersectionObserver" in window)) { cb(); return; }
  const seen = new IntersectionObserver((entries) => { if (entries.some((e) => e.isIntersecting)) { seen.disconnect(); cb(); } }, { threshold: share });
  seen.observe(el);
};
