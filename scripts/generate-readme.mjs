import { readFile, writeFile } from "node:fs/promises";

const stacks = JSON.parse(await readFile(new URL("../data/stacks.json", import.meta.url), "utf8"));
const library = JSON.parse(await readFile(new URL("../data/library.json", import.meta.url), "utf8"));
const papers = JSON.parse(await readFile(new URL("../data/papers.json", import.meta.url), "utf8"));
const domains = JSON.parse(await readFile(new URL("../data/domains.json", import.meta.url), "utf8"));

const DOMAIN_ORDER = [
  ["ground", "Ground"],
  ["air", "Air"],
  ["water", "Water"],
  ["space", "Space"],
  ["humanoids", "Humanoids"],
  ["core-stack", "Core stack"],
];

function link(title, url) {
  return url ? `[${title}](${url})` : title;
}

function stackLine(stack) {
  const bits = [
    stack.license || "license not verified",
    stack.level,
    stack.status || "status not recorded",
  ];
  if (stack.stars != null) bits.push(`${stack.stars} stars recorded`);
  return `- ${link(stack.title, stack.url)} — ${stack.summary} (${bits.join(" · ")})`;
}

const lines = [
  "# RoboAtlas",
  "",
  "All robotics in one place. This repository is the maintained catalog behind the RoboAtlas wiki: stacks, domain books and courses, library records, and recent arXiv `cs.RO` papers.",
  "",
  "The README is generated from `data/`. Edit the data files, then run `npm run generate`.",
  "",
  "- Code, schemas, and scripts: [MIT](LICENSE)",
  "- Curated catalog and wiki text: [CC BY-SA 4.0](LICENSE-CONTENT)",
  "",
  "Star counts, licenses, and activity labels are the values recorded on 25 Dec 2026. A quiet or unverified record stays marked. Paper abstracts are not copied.",
  "",
  "## Contents",
  "",
  "- [Domain stacks](#domain-stacks)",
  "- [Core stack](#core-stack)",
  "- [Books and courses](#books-and-courses)",
  "- [Library](#library)",
  "- [Recent papers](#recent-papers)",
  "- [Contribute](#contribute)",
  "- [Maintain](#maintain)",
  "- [Support](#support)",
  "- [License](#license)",
  "",
  "## Domain stacks",
  "",
];

for (const [slug, label] of DOMAIN_ORDER) {
  const rows = stacks.filter((stack) => stack.domain === slug);
  lines.push(`### ${label}`, "");
  if (slug !== "core-stack") {
    const domain = domains.find((item) => item.slug === slug);
    if (domain) lines.push(domain.tagline, "");
  }
  lines.push(...rows.map(stackLine), "");
}

lines.push("## Books and courses", "");
for (const domain of domains) {
  lines.push(`### ${domain.name}`, "");
  for (const book of domain.books) {
    lines.push(`- Book: ${link(book.title, book.url)}${book.note ? ` — ${book.note}` : ""}`);
  }
  for (const course of domain.courses) {
    lines.push(`- Course: ${link(course.title, course.url)}${course.note ? ` — ${course.note}` : ""}`);
  }
  lines.push("");
}

lines.push("## Library", "");
for (const topic of library.topics) {
  const rows = library.items.filter((item) => item.topic === topic.id);
  if (!rows.length) continue;
  lines.push(`### ${topic.label}`, "");
  for (const item of rows) {
    lines.push(`- ${link(item.title, item.url)} — ${item.provider}. ${item.access}. ${item.note}`);
  }
  lines.push("");
}

lines.push("## Recent papers", "");
lines.push(`Checked ${papers.checked}. Titles and links come from the public arXiv \`cs.RO\` feed.`, "");
for (const paper of papers.papers) {
  lines.push(`- ${link(paper.title, paper.url)} — ${paper.authors.join(", ")} · ${paper.published}`);
}

lines.push(
  "",
  "## Contribute",
  "",
  "Read [CONTRIBUTING.md](CONTRIBUTING.md). Add or correct a record in `data/`, run `npm run validate` and `npm run generate`, then open a pull request with the source URL for each changed fact.",
  "",
  "## Maintain",
  "",
  "Read [MAINTAINING.md](MAINTAINING.md). `npm run validate` checks the records. `npm run check-links` probes the public URLs. Quiet or archived projects stay marked.",
  "",
  "## Support",
  "",
  "RoboAtlas stays free. Buy Me a Coffee is the support path for this catalog. The coffee link is published only after the maintainer username is confirmed.",
  "",
  "## License",
  "",
  "Use MIT for the scripts and schemas. Use CC BY-SA 4.0 for the curated catalog: give credit to RoboAtlas, mark changes, and share adaptations under the same license.",
  "",
);

await writeFile(new URL("../README.md", import.meta.url), lines.join("\n"));
console.log(`wrote README.md with ${stacks.length} stacks`);
