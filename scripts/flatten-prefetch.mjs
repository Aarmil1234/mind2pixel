// On Windows, `next build` exports prefetch data as "__next.page/__PAGE__.txt", but browsers
// request "__next.page.__PAGE__.txt". This moves the files. On Linux and macOS it finds nothing to do.
import { readdirSync, renameSync, rmSync } from "node:fs";
import { join, relative, sep } from "node:path";

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));

function visit(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const path = join(dir, entry.name);
    if (!entry.name.startsWith("__next.")) {
      visit(path);
      continue;
    }
    for (const file of walk(path)) renameSync(file, join(dir, relative(dir, file).split(sep).join(".")));
    rmSync(path, { recursive: true });
  }
}

visit("out");
