import { cpSync, mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const target = join(process.cwd(), "public", "moments");
rmSync(target, { recursive: true, force: true });
mkdirSync(join(process.cwd(), "public"), { recursive: true });
cpSync(join(process.cwd(), "moments"), target, { recursive: true });
