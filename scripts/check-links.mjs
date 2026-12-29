import { mkdir, readFile, writeFile } from "node:fs/promises";

const stacks = JSON.parse(await readFile(new URL("../data/stacks.json", import.meta.url), "utf8"));
const library = JSON.parse(await readFile(new URL("../data/library.json", import.meta.url), "utf8"));
const papers = JSON.parse(await readFile(new URL("../data/papers.json", import.meta.url), "utf8"));
const domains = JSON.parse(await readFile(new URL("../data/domains.json", import.meta.url), "utf8"));

const targets = [];

function add(kind, id, url) {
  if (url) targets.push({ kind, id, url });
}

for (const stack of stacks) {
  add("stack", stack.id, stack.url);
  add("docs", stack.id, stack.docs);
}
for (const item of library.items) add("library", item.id, item.url);
for (const paper of papers.papers) add("paper", paper.id, paper.url);
for (const paper of papers.landmark || []) add("landmark", paper.id, paper.url);
for (const domain of domains) {
  for (const book of domain.books || []) add("book", `${domain.slug}:${book.title}`, book.url);
  for (const course of domain.courses || []) add("course", `${domain.slug}:${course.title}`, course.url);
}

async function probe(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    let response = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: controller.signal,
      headers: { "user-agent": "RoboAtlas-catalog-check/0.1" },
    });
    if (response.status === 405 || response.status === 403 || response.status === 400) {
      response = await fetch(url, {
        method: "GET",
        redirect: "follow",
        signal: controller.signal,
        headers: { "user-agent": "RoboAtlas-catalog-check/0.1" },
      });
    }
    return { status: response.status, ok: response.status < 400 || response.status === 403 };
  } catch (error) {
    return { status: 0, ok: false, error: error instanceof Error ? error.message : "request failed" };
  } finally {
    clearTimeout(timer);
  }
}

const results = [];
const queue = [...targets];
const workers = Array.from({ length: 8 }, async () => {
  while (queue.length) {
    const target = queue.shift();
    const probeResult = await probe(target.url);
    results.push({ ...target, ...probeResult });
  }
});
await Promise.all(workers);

results.sort((a, b) => a.url.localeCompare(b.url));
const broken = results.filter((item) => !item.ok);
const githubMissing = broken.filter((item) => item.url.includes("github.com/") && item.status === 404);

await mkdir(new URL("../reports/", import.meta.url), { recursive: true });
await writeFile(
  new URL("../reports/link-check.json", import.meta.url),
  `${JSON.stringify({ checked: new Date().toISOString().slice(0, 10), total: results.length, broken: broken.length, results }, null, 2)}\n`,
);

console.log(`checked=${results.length} broken=${broken.length} github404=${githubMissing.length}`);
if (githubMissing.length) {
  console.error(githubMissing.map((item) => `${item.id} ${item.url}`).join("\n"));
  process.exit(1);
}
