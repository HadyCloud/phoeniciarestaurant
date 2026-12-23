/**
 * Films of the site: `pnpm assets:video`
 * video/*.mp4 (cut by scripts/film/montage.py: 24 fps, saturation 0.92, 0.6 s dissolves, seamless loop, no sound)
 * → public/video/<name>-<height>.{mp4,webm}, H.264 and VP9, plus the first frame as <name>-affiche.{avif,webp}.
 */
import { execFileSync, spawn } from "node:child_process";
import { mkdirSync, statSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const ROOT = new URL("..", import.meta.url).pathname;
const OUT = join(ROOT, "public/video");

type Size = { name: string; scale: string; h264: number; vp9: number };
/** `h264` and `vp9` are quality settings (lower = finer), chosen by eye at full size. */
const films: { src: string; name: string; poster: number; sizes: Size[] }[] = [
  {
    src: "accueil",
    name: "hero",
    poster: 1920,
    sizes: [
      { name: "720", scale: "1280:720", h264: 26, vp9: 37 },
      { name: "1080", scale: "1920:1080", h264: 26, vp9: 38 },
    ],
  },
  {
    src: "portrait",
    name: "hero-tel",
    poster: 720,
    sizes: [{ name: "720", scale: "720:1280", h264: 27, vp9: 38 }],
  },
  { src: "avis", name: "avis", poster: 1680, sizes: [{ name: "720", scale: "1680:720", h264: 27, vp9: 38 }] },
  {
    src: "avis-tel",
    name: "avis-tel",
    poster: 960,
    sizes: [{ name: "720", scale: "960:720", h264: 27, vp9: 38 }],
  },
];

const ffmpeg = (args: string[]) =>
  new Promise<void>((done, fail) => {
    const p = spawn("ffmpeg", ["-v", "error", "-y", ...args], { stdio: "inherit" });
    p.on("exit", (code) => (code === 0 ? done() : fail(new Error(`ffmpeg ${args.join(" ")}`))));
  });
const report = (file: string) =>
  console.log(file.slice(OUT.length + 1), `${Math.round(statSync(file).size / 1024)} Ko`);

mkdirSync(OUT, { recursive: true });
const only = process.argv[2];

for (const film of films.filter((f) => !only || f.name === only)) {
  const src = join(ROOT, "video", `${film.src}.mp4`);

  const frame = execFileSync(
    "ffmpeg",
    ["-v", "error", "-i", src, "-frames:v", "1", "-f", "image2pipe", "-c:v", "png", "-"],
    {
      maxBuffer: 1 << 26,
    },
  );
  const poster = sharp(frame).resize({ width: film.poster });
  await poster
    .clone()
    .avif({ quality: 44, effort: 7 })
    .toFile(join(OUT, `${film.name}-affiche.avif`));
  await poster
    .clone()
    .webp({ quality: 72, effort: 6 })
    .toFile(join(OUT, `${film.name}-affiche.webp`));
  report(join(OUT, `${film.name}-affiche.avif`));

  for (const size of film.sizes) {
    const base = join(OUT, `${film.name}-${size.name}`);
    const input = ["-i", src, "-an", "-vf", `scale=${size.scale}:flags=lanczos,format=yuv420p`];
    const colour = [
      "-colorspace",
      "bt709",
      "-color_primaries",
      "bt709",
      "-color_trc",
      "bt709",
      "-color_range",
      "tv",
    ];
    const vp9 = [
      ...input,
      "-c:v",
      "libvpx-vp9",
      "-b:v",
      "0",
      "-crf",
      `${size.vp9}`,
      "-row-mt",
      "1",
      "-tile-columns",
      "2",
      ...colour,
    ];
    const log = join("/tmp", `phoenicia-${film.name}-${size.name}`);
    await Promise.all([
      ffmpeg([
        ...input,
        "-c:v",
        "libx264",
        "-preset",
        "slow",
        "-crf",
        `${size.h264}`,
        "-movflags",
        "+faststart",
        ...colour,
        `${base}.mp4`,
      ]),
      (async () => {
        await ffmpeg([...vp9, "-pass", "1", "-passlogfile", log, "-cpu-used", "4", "-f", "null", "-"]);
        await ffmpeg([...vp9, "-pass", "2", "-passlogfile", log, "-cpu-used", "2", `${base}.webm`]);
      })(),
    ]);
    report(`${base}.mp4`);
    report(`${base}.webm`);
  }
}
