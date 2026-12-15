// Embeds snippet files into code fences of the slide markdown.
// A fence whose first line is a comment naming a file, e.g.
//   ```py [|3-5|]          ```java
//   # ./python/foo.py      // ./java/Foo.java#L3-L13
// has its body replaced by that file (or the inclusive line range, dedented).
// Usage: node slides/embed.mjs [--verify]
import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const verify = process.argv.includes("--verify");
const contentDir = new URL("./content/", import.meta.url);
const snippetDir = new URL("../snippets/", import.meta.url);

const fence = /^```(.*)\r?\n((?:#|\/\/) (\.\/\S+?)(?:#L(\d+)-L(\d+))?)\r?\n[\s\S]*?^```$/gm;

let stale = [];
for (const name of readdirSync(contentDir).filter((f) => f.endsWith(".md"))) {
  const path = new URL(name, contentDir);
  const text = readFileSync(path, "utf8");
  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  const out = text.replace(fence, (_, info, comment, file, from, to) => {
    let lines = readFileSync(new URL(file, snippetDir), "utf8").split(/\r?\n/);
    if (from) {
      lines = lines.slice(from - 1, to);
      const indent = Math.min(...lines.filter((l) => l.trim()).map((l) => l.search(/\S/)));
      lines = lines.map((l) => l.slice(indent));
    }
    // ponytail: a whole file keeps its trailing newline (an empty last line), as embedme did
    const code = lines.join(eol);
    return ["```" + info, comment, "", code, "```"].join(eol);
  });
  if (out === text) continue;
  stale.push(name);
  if (!verify) writeFileSync(path, out);
}

console.log(stale.length ? `${verify ? "stale" : "updated"}: ${stale.join(", ")}` : "all snippets up to date");
if (verify && stale.length) process.exit(1);
