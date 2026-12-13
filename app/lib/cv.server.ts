import fs from "node:fs";
import path from "node:path";

export const HAS_CV = fs.existsSync(path.join(process.cwd(), "public", "cv.pdf"));
