import fs from "fs";

const svg = fs.readFileSync("public/india-map.svg", "utf8");
const paths = [...svg.matchAll(/<path\s+id="([^"]+)"\s+name="([^"]+)"\s+d="([^"]+)"/g)].map((m) => ({
  id: m[1],
  name: m[2],
  d: m[3],
}));

fs.mkdirSync("src/data", { recursive: true });
fs.writeFileSync("src/data/indiaMapPaths.json", JSON.stringify(paths));
console.log("paths:", paths.length);
