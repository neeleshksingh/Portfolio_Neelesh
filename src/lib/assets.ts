import "server-only";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { site } from "@/data/site";

/** True once a real PDF is in place, so a download button can never be a dead link. */
export const hasResume = () => existsSync(join(process.cwd(), "public", site.resumePath));
