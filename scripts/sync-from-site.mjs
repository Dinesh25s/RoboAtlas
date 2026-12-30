import { access, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const catalogRoot = resolve(here, "..");

async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

async function resolveSiteRoot() {
  if (process.env.ROBOATLAS_SITE) return resolve(process.env.ROBOATLAS_SITE);
  const parent = resolve(catalogRoot, "..");
  if (await exists(resolve(parent, "src/data/resources.json"))) return parent;
  return resolve(catalogRoot, "../tmp-bd442dca5b6b72df");
}

const siteRoot = await resolveSiteRoot();
const dataDir = resolve(catalogRoot, "data");

const resources = JSON.parse(await readFile(resolve(siteRoot, "src/data/resources.json"), "utf8"));
const stacks = resources.map((resource) => ({
  id: resource.slug,
  title: resource.title,
  url: resource.github_url || resource.source_url || null,
  docs: resource.documentation_url || null,
  domain: resource.domain_group || resource.primary_domain,
  type: resource.resource_type,
  level: resource.difficulty_level,
  license: resource.license_spdx || null,
  summary: resource.short_description,
  status: resource.activity || resource.maintenance_status || null,
  stars: resource.repository_stars ?? null,
  last_push: (resource.latest_repository_update || "").slice(0, 10) || null,
  last_verified: "2026-12-25",
  ros: resource.current_ros_distributions || [],
}));

const domainsJson = JSON.parse(await readFile(resolve(siteRoot, "src/data/domains.json"), "utf8"));
const domains = domainsJson.domains.map((domain) => ({
  slug: domain.slug,
  name: domain.name,
  tagline: domain.tagline,
  books: domain.books || [],
  courses: domain.courses || [],
}));

const library = JSON.parse(await readFile(resolve(siteRoot, "src/data/library.json"), "utf8"));
const feeds = JSON.parse(await readFile(resolve(siteRoot, "src/data/feeds.json"), "utf8"));

await writeFile(resolve(dataDir, "stacks.json"), `${JSON.stringify(stacks, null, 2)}\n`);
await writeFile(resolve(dataDir, "domains.json"), `${JSON.stringify(domains, null, 2)}\n`);
await writeFile(resolve(dataDir, "library.json"), `${JSON.stringify(library, null, 2)}\n`);
await writeFile(resolve(dataDir, "papers.json"), `${JSON.stringify({ checked: feeds.checked, note: feeds.note, papers: feeds.papers, landmark: feeds.landmark || [] }, null, 2)}\n`);
console.log(`synced from ${siteRoot} stacks=${stacks.length} domains=${domains.length} library=${library.items.length} papers=${feeds.papers.length} landmark=${(feeds.landmark || []).length}`);
