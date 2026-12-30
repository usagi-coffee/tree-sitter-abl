import { watch } from "node:fs";

const files = new Bun.Glob("**/*.{js,json,p}");
let timer;
let running = false;
let pending = false;

async function parse() {
  pending = true;
  if (running) return;

  running = true;
  while (pending) {
    pending = false;
    await Bun.spawn(["bun", "run", "parse", "example.p"], {
      stdout: "inherit",
      stderr: "inherit",
    }).exited;
  }
  running = false;
}

watch(".", { recursive: true }, (_, path) => {
  if (!files.match(path) || /^(src|node_modules|\.git)\//.test(path)) return;
  clearTimeout(timer);
  timer = setTimeout(parse, 100);
});

await parse();
