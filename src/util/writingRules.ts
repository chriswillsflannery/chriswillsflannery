import { readFileSync } from "fs";
import path from "path";

const STYLE_DIR = path.join(process.cwd(), "style");

function read(file: string) {
  return readFileSync(path.join(STYLE_DIR, file), "utf8");
}

function stripFrontmatter(markdown: string) {
  return markdown.replace(/^---\n[\s\S]*?\n---\n/, "");
}

export function getWritingRules() {
  const intro = `# Writing rules

Chris Wills Flannery's rules for prose. If you are an agent writing or editing text for me, apply all of them.

There are two parts. Part 1 is the base list, §1 to §26, from [blader/humanizer](https://github.com/blader/humanizer) (MIT license, copyright 2025 Siqi Chen), included unmodified. Part 2 is a sample of my writing to match, then my own rules, §27 onward. Where they conflict, Part 2 wins.

Raw markdown of this page: [/writing-rules.md](/writing-rules.md)
`;

  return [
    intro,
    "# Part 1: Humanizer (blader/humanizer v4.0.0)\n",
    stripFrontmatter(read("upstream/humanizer.md")).trim(),
    "\n# Part 2: Personal rules\n",
    read("personal.md").replace(/^# Personal rules\n/, "").trim(),
    "",
  ].join("\n");
}
