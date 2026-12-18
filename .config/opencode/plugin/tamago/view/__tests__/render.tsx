/** @jsxImportSource @opentui/solid */
import { testRender, type JSX } from "@opentui/solid";

export type Size = { width: number; height: number };
/** The width is the real sidebar, measured 2026-09-25; the height is a test viewport, raised from
 * 18 to fit a Bubble above the taller, 16-cell sprite — a real sidebar is as tall as the terminal. */
export const SIDEBAR: Size = { width: 37, height: 24 };
/** The real dialog is OpenCode's `xlarge` preset (shell/dialogs.tsx): 116 columns, and as tall as its
 * content, below a gap of a quarter of the terminal. The height is what the tallest card, four held
 * Traits, needs: 33 rows, about what the owner's card took in a running TUI on 2026-12-17. Under the
 * quarter gap, a terminal shorter than about 45 rows cuts it. The width
 * stays the medium preset's 60, narrower than the real dialog, so every frame is laid out tighter than
 * it will be. */
export const DIALOG: Size = { width: 60, height: 33 };

/** Renders once and returns the setup plus a `frame()` that renders again and captures the characters. */
export async function mount(node: () => JSX.Element, size: Size = DIALOG) {
  const setup = await testRender(node, { width: size.width, height: size.height });
  const frame = async (): Promise<string> => {
    await setup.renderOnce();
    return setup.captureCharFrame();
  };
  return { ...setup, frame };
}

/** One frame of `node`, trailing spaces stripped per line so snapshots stay readable. */
export async function frame(node: () => JSX.Element, size: Size = DIALOG): Promise<string> {
  const { frame: capture } = await mount(node, size);
  return trim(await capture());
}

export function trim(frame: string): string {
  return frame
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .replace(/\n+$/, "");
}
