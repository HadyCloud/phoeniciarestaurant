import { expect, type Locator } from "@playwright/test";
import sharp from "sharp";

/** Runs in the page. For each dish of the table, once its lamp is lit, the side of the photo where its name stands. */
export function places(dishes: Element[]) {
  return dishes.map((dish) => {
    const [lamp, name] = [dish.querySelector("[data-reveal]"), dish.querySelector(".display")];
    if (!lamp || !name || getComputedStyle(lamp).opacity !== "1") return "dark";
    const [photo, words] = [lamp.getBoundingClientRect(), name.getBoundingClientRect()];
    const x = words.x + words.width / 2 - (photo.x + photo.width / 2);
    const y = words.y + words.height / 2 - (photo.y + photo.height / 2);
    if (Math.abs(x) > Math.abs(y)) return x < 0 ? "left" : "right";
    return y < 0 ? "above" : "below";
  });
}

const HIDE_WORDS =
  "header { visibility: hidden !important } [data-testid=table] * { color: transparent !important }";

/** Contrast of each text of the table with what really stands behind it: the letters are hidden, the picture is read. */
export async function contrasts(table: Locator) {
  // Even with reduced motion, a change of size or of light takes a frame or two.
  const moving = () =>
    table.evaluate((t) => t.getAnimations({ subtree: true }).filter((a) => a.playState === "running").length);
  await expect.poll(moving).toBe(0);
  const texts = await table.evaluate((root) => {
    const origin = root.getBoundingClientRect();
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const found: {
      text: string;
      colour: number[];
      min: number;
      x: number;
      y: number;
      w: number;
      h: number;
    }[] = [];
    while (walker.nextNode()) {
      const parent = walker.currentNode.parentElement;
      const text = walker.currentNode.textContent?.trim();
      const folded = parent?.closest("[data-testid=ingredients]")?.clientHeight === 0;
      if (!parent || !text || folded || !parent.checkVisibility()) continue;
      const { color, fontSize } = getComputedStyle(parent);
      const range = document.createRange();
      range.selectNodeContents(walker.currentNode);
      for (const r of range.getClientRects())
        found.push({
          text,
          colour: (color.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number),
          min: Number.parseFloat(fontSize) >= 24 ? 3 : 4.5, // WCAG AA, large text and the rest
          x: r.x - origin.x,
          y: r.y - origin.y,
          w: r.width,
          h: r.height,
        });
    }
    return found;
  });

  const style = await table.page().addStyleTag({ content: HIDE_WORDS });
  const picture = sharp(await table.screenshot({ animations: "disabled" })).removeAlpha();
  await style.evaluate((e) => (e as HTMLStyleElement).remove());
  const { data, info } = await picture.raw().toBuffer({ resolveWithObject: true });

  const light = (rgb: ArrayLike<number>, i = 0) => {
    const [r = 0, g = 0, b = 0] = [rgb[i], rgb[i + 1], rgb[i + 2]].map((v = 0) =>
      v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4,
    );
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  return texts.map(({ text, colour, min, x, y, w, h }) => {
    const behind: number[] = [];
    for (let row = Math.max(0, Math.round(y)); row < Math.min(info.height, y + h); row++)
      for (let col = Math.max(0, Math.round(x)); col < Math.min(info.width, x + w); col++)
        behind.push(light(data, (row * info.width + col) * 3));
    behind.sort((a, b) => a - b);
    // All the text is light on dark: the brightest points count, but for the 1 % that only touch a corner.
    const brightest = behind[Math.floor(behind.length * 0.99)] ?? 1;
    return { text, min, ratio: (light(colour) + 0.05) / (brightest + 0.05) };
  });
}
