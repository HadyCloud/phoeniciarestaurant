/**
 * Entry of the trial Worker; trial.ts copies it next to the build. Files come from the Worker itself,
 * everything else goes to the site as usual.
 */
import site from "../worker.js";
import { files, headerSets } from "./files.js";

export default {
  fetch(request, env, ctx) {
    const file = files[new URL(request.url).pathname];
    const reading = request.method === "GET" || request.method === "HEAD";
    return file && reading ? send(request, file) : site.fetch(request, env, ctx);
  },
};

async function send(request, [type, tag, set, load]) {
  const headers = new Headers(headerSets[set]);
  headers.set("Content-Type", type);
  headers.set("ETag", tag);
  headers.set("Accept-Ranges", "bytes");
  if (request.headers.get("If-None-Match")?.includes(tag))
    return new Response(null, { status: 304, headers });

  const { default: bytes } = await load();
  const size = bytes.byteLength;
  // Safari only plays a film that can be read piece by piece.
  const [, from, to] = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("Range") ?? "") ?? [];
  if (!from && !to) return new Response(bytes, { headers });
  const first = from ? Number(from) : Math.max(size - Number(to), 0);
  const last = from && to ? Math.min(Number(to), size - 1) : size - 1;
  if (first > last) {
    headers.set("Content-Range", `bytes */${size}`);
    return new Response(null, { status: 416, headers });
  }
  headers.set("Content-Range", `bytes ${first}-${last}/${size}`);
  return new Response(new Uint8Array(bytes, first, last - first + 1), { status: 206, headers });
}
