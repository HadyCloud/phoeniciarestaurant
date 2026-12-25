/** Before each build: stops it when content/carte.json is not valid. The site online then stays as it is. */
import { existsSync, readFileSync } from "node:fs";
import { z } from "zod";
import { menuSchema } from "../src/content/menu-schema.ts";

const menu = menuSchema.safeParse(JSON.parse(readFileSync("content/carte.json", "utf8")));
const problem = menu.success
  ? menu.data.categories
      .flatMap((category) => category.items)
      .flatMap(({ photo }) => (typeof photo === "object" ? [photo.small, photo.large] : []))
      .filter((file) => !existsSync(`public${file}`))
      .map((file) => `✖ public${file} does not exist`)
      .join("\n")
  : z.prettifyError(menu.error);
if (problem) {
  console.error(`content/carte.json is not valid:\n${problem}`);
  process.exit(1);
}
