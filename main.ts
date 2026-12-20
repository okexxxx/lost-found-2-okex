import fs from "fs";

// Funny: a "forever" wedding ring is lost, and the owner has checked this notice six times.
const text =
  "Found 14 Dec, Platform 2: one wedding ring engraved 'Forever, M. 2019'. Please claim at the station office; the owner has viewed this notice six times.";

let target = "/output/entry.txt";
try {
  fs.writeFileSync(target, text, "utf8");
} catch {
  target = "./entry.txt";
  fs.writeFileSync(target, text, "utf8");
}

console.log("Tulis ke:", target);
