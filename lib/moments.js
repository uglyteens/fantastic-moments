import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";

function imageUrl(basePath, path) {
  return `${basePath}/${path.split("/").map(encodeURIComponent).join("/")}`;
}

export function readMoments({ file = join(process.cwd(), "moments.yml"), basePath = "" } = {}) {
  const moments = parse(readFileSync(file, "utf8"));
  if (!Array.isArray(moments)) throw new Error("moments.yml must contain a list");

  return moments
    .map((moment, index) => {
      if (!moment?.title || !moment?.date || !Array.isArray(moment.images) || !moment.images.length) {
        throw new Error(`Moment ${index + 1} requires title, date and images`);
      }
      return {
        ...moment,
        date: String(moment.date),
        description: moment.description || "",
        tags: Array.isArray(moment.tags) ? moment.tags : [],
        images: moment.images.map((path) => ({ src: imageUrl(basePath, path), alt: moment.title })),
      };
    })
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
}
