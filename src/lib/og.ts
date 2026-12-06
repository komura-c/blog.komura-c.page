import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { BLOG_SITE_TITLE } from "../config";

type Font = { name: string; data: Buffer; weight: 700; style: "normal" };

let fontsCache: Promise<Font[]> | undefined;

// Satori cannot read woff2 and does not fall back across Fontsource's numbered
// unicode-range subsets, so the single "japanese" subset (kana, kanji and ASCII) is used.
function loadFonts(): Promise<Font[]> {
  fontsCache ??= (async () => {
    const require = createRequire(import.meta.url);
    const dir = join(dirname(require.resolve("@fontsource/noto-sans-jp/package.json")), "files");
    const data = await readFile(join(dir, "noto-sans-jp-japanese-700-normal.woff"));
    return [{ name: "Noto Sans JP", data, weight: 700, style: "normal" }];
  })();
  return fontsCache;
}

const h = (type: string, style: Record<string, unknown>, children?: unknown) => ({
  type,
  props: { style, children },
});

export async function renderOgImage({ title, label }: { title: string; label?: string }) {
  const svg = await satori(
    h(
      "div",
      {
        width: 1200,
        boxSizing: "border-box",
        height: 630,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        color: "#fff",
        fontFamily: "Noto Sans JP",
        backgroundColor: "#2d4a73",
        backgroundImage:
          "radial-gradient(circle at 12% 8%, rgba(255,126,95,0.55), transparent 45%), radial-gradient(circle at 92% 0%, rgba(107,140,190,0.6), transparent 50%), linear-gradient(135deg, #2d4a73, #4a6fa5)",
      },
      [
        label
          ? h(
              "div",
              {
                display: "flex",
                alignSelf: "flex-start",
                fontSize: 28,
                padding: "8px 24px",
                borderRadius: 999,
                backgroundColor: "rgba(255,255,255,0.18)",
              },
              label,
            )
          : h("div", { display: "flex" }),
        h(
          "div",
          { display: "flex", width: 1040, fontSize: title.length > 40 ? 56 : 68, lineHeight: 1.35 },
          title,
        ),
        h("div", { display: "flex", alignItems: "center", gap: 20, fontSize: 32, opacity: 0.9 }, [
          h("div", { width: 56, height: 8, borderRadius: 4, backgroundColor: "#feb47b" }),
          h("div", { display: "flex" }, BLOG_SITE_TITLE),
        ]),
      ],
    ) as Parameters<typeof satori>[0],
    { width: 1200, height: 630, fonts: await loadFonts() },
  );
  return new Resvg(svg).render().asPng();
}
