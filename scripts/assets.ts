/** Everything in public/ that is produced from photos/, video/ and the logo: `pnpm assets` */
import { execFileSync } from "node:child_process";
import { join } from "node:path";

for (const script of ["photos", "video", "og", "photo-docs"]) {
  console.log(`\n${script}`);
  execFileSync(process.execPath, [join(import.meta.dirname, `${script}.ts`)], { stdio: "inherit" });
}
