import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { readMoments } from "./moments.js";

test("reads, sorts and expands YAML moment data", () => {
  const root = mkdtempSync(join(tmpdir(), "fantastic-moments-"));
  const file = join(root, "moments.yml");
  writeFileSync(file, `
- title: older
  date: "2015-3-10"
  images: [moments/older/one.jpg]
- title: newer
  date: "2017-10-10"
  tags: [one, two]
  images:
    - moments/newer/one.jpg
    - moments/newer/two.jpg
`);

  const moments = readMoments({ file, basePath: "/fantastic-moments" });
  assert.deepEqual(moments.map(({ title }) => title), ["newer", "older"]);
  assert.equal(moments[0].images[1].src, "/fantastic-moments/moments/newer/two.jpg");
  assert.deepEqual(moments[0].tags, ["one", "two"]);
  rmSync(root, { recursive: true });
});
