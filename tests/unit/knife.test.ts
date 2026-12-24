import { describe, it, expect } from "vitest";
import { startKnife, FOLD_MS, OPEN_MS } from "../../src/islands/knife";

function setup(reducedMotion = false) {
  const classes = new Set<string>(), on = new Map<string, () => void>(), timers: { cb: () => void; ms: number }[] = [];
  let see = () => {};
  const root = { classList: { add: (c: string) => void classes.add(c), remove: (c: string) => void classes.delete(c) }, addEventListener: (t: string, cb: () => void) => void on.set(t, cb) };
  startKnife({ root, reducedMotion, whenSeen: (cb) => { see = cb; }, later: (cb, ms) => timers.push({ cb, ms }) });
  return { classes, on, timers, see: () => see(), tick: () => { const t = timers.shift()!; t.cb(); return t.ms; } };
}

describe("startKnife", () => {
  it("waits folded until it is seen, then opens", () => {
    const k = setup();
    expect([...k.classes]).toEqual(["folded"]);
    k.see();
    expect([...k.classes]).toEqual(["opening"]);
    expect(k.tick()).toBe(OPEN_MS);
    expect([...k.classes]).toEqual([]);
  });
  it("pointing or tapping folds it and opens it again", () => {
    for (const how of ["pointerenter", "click"]) {
      const k = setup(); k.see(); k.tick();
      k.on.get(how)!();
      expect([...k.classes]).toEqual(["folded"]);
      expect(k.tick()).toBe(FOLD_MS);
      expect([...k.classes]).toEqual(["opening"]);
    }
  });
  it("never restarts while it is moving or before it was seen", () => {
    const k = setup();
    k.on.get("click")!();
    expect(k.timers).toHaveLength(0);
    k.see(); k.on.get("click")!();
    expect([...k.classes]).toEqual(["opening"]);
    expect(k.timers).toHaveLength(1);
  });
  it("stays open and still with reduced motion", () => {
    const k = setup(true);
    expect(k.classes.size + k.on.size).toBe(0);
  });
});
