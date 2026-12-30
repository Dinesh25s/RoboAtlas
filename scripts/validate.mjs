import { readFile } from "node:fs/promises";

const stacks = JSON.parse(await readFile(new URL("../data/stacks.json", import.meta.url), "utf8"));
const library = JSON.parse(await readFile(new URL("../data/library.json", import.meta.url), "utf8"));
const papers = JSON.parse(await readFile(new URL("../data/papers.json", import.meta.url), "utf8"));
const domains = JSON.parse(await readFile(new URL("../data/domains.json", import.meta.url), "utf8"));

const errors = [];
const ids = new Set();
const urls = new Set();

if (stacks.length < 98) errors.push(`expected at least 98 stacks, found ${stacks.length}`);

for (const stack of stacks) {
  for (const key of ["id", "title", "domain", "type", "level", "summary", "last_verified"]) {
    if (!stack[key]) errors.push(`${stack.id || "unknown"} missing ${key}`);
  }
  if (ids.has(stack.id)) errors.push(`duplicate id ${stack.id}`);
  ids.add(stack.id);
  if (stack.url) {
    if (urls.has(stack.url)) errors.push(`duplicate url ${stack.url}`);
    urls.add(stack.url);
  }
}

if (!Array.isArray(library.items) || library.items.length === 0) errors.push("library is empty");
if (!Array.isArray(papers.papers) || papers.papers.length === 0) errors.push("papers are empty");
if (!Array.isArray(papers.landmark)) errors.push("landmark papers missing");
if (!Array.isArray(domains) || domains.length !== 5) errors.push("expected 5 domains");

const stackIds = new Set(stacks.map((stack) => stack.id));
const landmarkIds = new Set();
const landmarkUrls = new Set();
const allowedDomains = new Set(["ground", "air", "water", "space", "humanoids", "core-stack"]);

for (const paper of papers.landmark || []) {
  for (const key of ["id", "title", "url", "published", "why"]) {
    if (!paper[key]) errors.push(`landmark ${paper.id || "unknown"} missing ${key}`);
  }
  if (!Array.isArray(paper.authors) || paper.authors.length === 0) errors.push(`landmark ${paper.id || "unknown"} missing authors`);
  if (paper.url && !paper.url.startsWith("https://arxiv.org/abs/")) errors.push(`landmark ${paper.id} url is not an arXiv abstract`);
  if (paper.domain && !allowedDomains.has(paper.domain)) errors.push(`landmark ${paper.id} has unknown domain ${paper.domain}`);
  if (landmarkIds.has(paper.id)) errors.push(`duplicate landmark id ${paper.id}`);
  landmarkIds.add(paper.id);
  if (paper.url) {
    if (landmarkUrls.has(paper.url)) errors.push(`duplicate landmark url ${paper.url}`);
    landmarkUrls.add(paper.url);
  }
  for (const stackId of paper.stackIds || []) {
    if (!stackIds.has(stackId)) errors.push(`landmark ${paper.id} unknown stack ${stackId}`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(`ok stacks=${stacks.length} library=${library.items.length} papers=${papers.papers.length} landmark=${(papers.landmark || []).length} domains=${domains.length}`);
