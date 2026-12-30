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

function bookUrl(book) {
  return book.url || book.companionUrl || "";
}

function stackLine(stack) {
  const bits = [stack.license || "license not verified", stack.status || "status not recorded"];
  return `- ${link(stack.title, stack.url)} - ${stack.summary} ${bits.join(". ")}.`;
}

const lines = [
  "# RoboAtlas",
  "",
  "All robotics in one place.",
  "",
  "RoboAtlas is a maintained robotics list: stacks, books, courses, tools, and recent papers. It is kept as a separate repository.",
  "",
  "## Contents",
  "",
  "- [Ground](#ground)",
  "- [Air](#air)",
  "- [Water](#water)",
  "- [Space](#space)",
  "- [Humanoids](#humanoids)",
  "- [Core stack](#core-stack)",
  "- [Books and courses](#books-and-courses)",
  "- [Library](#library)",
  "- [Landmark papers](#landmark-papers)",
  "- [Recent papers](#recent-papers)",
  "- [Contributors](#contributors)",
  "- [Contribute](#contribute)",
  "- [Maintain](#maintain)",
  "- [Support](#support)",
  "- [License](#license)",
  "",
];

for (const [slug, label] of DOMAIN_ORDER) {
  const rows = stacks.filter((stack) => stack.domain === slug);
  lines.push(`## ${label}`, "");
  if (slug !== "core-stack") {
    const domain = domains.find((item) => item.slug === slug);
    if (domain) lines.push(domain.tagline, "");
  } else {
    lines.push("Shared middleware, simulation, perception, and control used across domains.", "");
  }
  lines.push(...rows.map(stackLine), "");
}

lines.push("## Books and courses", "");
for (const domain of domains) {
  lines.push(`### ${domain.name}`, "");
  for (const book of domain.books) {
    lines.push(`- ${link(book.title, bookUrl(book))} - ${book.note || "Book"}`);
  }
  for (const course of domain.courses) {
    lines.push(`- ${link(course.title, course.url)} - ${course.note || "Course"}`);
  }
  lines.push("");
}

lines.push("## Library", "");
for (const topic of library.topics) {
  const rows = library.items.filter((item) => item.topic === topic.id);
  if (!rows.length) continue;
  lines.push(`### ${topic.label}`, "");
  for (const item of rows) {
    lines.push(`- ${link(item.title, item.url)} - ${item.provider}. ${item.access}. ${item.note}`);
  }
  lines.push("");
}

lines.push("## Landmark papers", "");
if (!papers.landmark.length) {
  lines.push("No landmark papers are recorded yet.", "");
} else {
  for (const paper of papers.landmark) {
    const why = paper.why ? ` ${paper.why}` : "";
    const stacksForPaper = (paper.stackIds || [])
      .map((id) => stacks.find((stack) => stack.id === id))
      .filter(Boolean)
      .map((stack) => link(stack.title, stack.url));
    const related = stacksForPaper.length ? ` Related stacks: ${stacksForPaper.join(", ")}.` : "";
    lines.push(`- ${link(paper.title, paper.url)} - ${paper.authors.join(", ")}. ${paper.published}.${why}${related}`);
  }
  lines.push("");
}
lines.push("## Recent papers", "");
lines.push(`Checked ${papers.checked}. Titles and links come from the public arXiv \`cs.RO\` feed. Abstracts are not copied.`, "");
for (const paper of papers.papers) {
  lines.push(`- ${link(paper.title, paper.url)} - ${paper.authors.join(", ")}. ${paper.published}.`);
}

lines.push(
  "",
  "## Contributors",
  "",
  "- [Sai Dinesh Sarisa](https://github.com/Dinesh25s) maintains this list.",
  "- [SARISA Robotics](https://github.com/sarisarobotics) is a contributor. Its own repository stays separate: [sarisarobotics/sarisarobotics](https://github.com/sarisarobotics/sarisarobotics).",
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
  "- Scripts and schemas: [MIT](LICENSE)",
  "- Curated catalog: [CC BY-SA 4.0](LICENSE-CONTENT)",
  "",
  "Share the catalog with credit to RoboAtlas, mark changes, and keep adaptations under the same license.",
  "",
);

await writeFile(new URL("../README.md", import.meta.url), lines.join("\n"));
console.log(`wrote README.md with ${stacks.length} stacks`);
