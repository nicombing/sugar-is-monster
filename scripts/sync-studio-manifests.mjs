import fs from "fs";
import path from "path";

const cwd = process.cwd();
const episodesRoot = path.join(cwd, "episodes");

if (!fs.existsSync(episodesRoot)) {
  process.exit(0);
}

for (const entry of fs.readdirSync(episodesRoot, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const epDir = path.join(episodesRoot, entry.name);
  const briefPath = path.join(epDir, "brief.json");
  if (!fs.existsSync(briefPath)) continue;

  const brief = JSON.parse(fs.readFileSync(briefPath, "utf8"));
  const baseDir = brief.productionOutputs?.baseDir || `episodes/${entry.name}/outputs`;
  const absOutputsDir = path.join(cwd, baseDir);
  const required = brief.productionOutputs?.requiredFiles || [];

  const files = {};
  let present = 0;
  for (const relPath of required) {
    const fullPath = path.join(absOutputsDir, ...relPath.split("/"));
    let exists = false;
    let sizeBytes = 0;
    if (fs.existsSync(fullPath)) {
      const stat = fs.statSync(fullPath);
      exists = stat.isFile() && stat.size > 0;
      sizeBytes = stat.size;
    }
    if (exists) present += 1;
    files[relPath] = { exists, sizeBytes };
  }

  const outPath = path.join(epDir, "outputs-manifest.json");
  fs.writeFileSync(
    outPath,
    JSON.stringify(
      {
        syncedAt: new Date().toISOString(),
        presentCount: present,
        totalCount: required.length,
        files,
      },
      null,
      2
    ) + "\n",
    "utf8"
  );
  console.log(`Synced ${entry.name}/outputs-manifest.json: ${present}/${required.length} files`);
}
