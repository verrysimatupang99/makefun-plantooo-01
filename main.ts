// main.ts — tiny out-of-office CLI.
// Prints a fixed "on leave" line; --shout uppercases it, --help shows usage.

const LINE = "On leave. Unlike you, the sun actually shows up for me every morning.";

function renderLine(shout) {
  return shout ? LINE.toUpperCase() : LINE;
}

function parseFlags(argv) {
  const flags = new Set();
  const unknown = [];
  for (const arg of argv.slice(2)) {
    if (arg === "--shout" || arg === "--help") {
      flags.add(arg);
    } else {
      unknown.push(arg);
    }
  }
  return { flags, unknown };
}

function usage() {
  process.stderr.write("Usage: node main.ts [--shout] [--help]\n");
  process.stderr.write("\n");
  process.stderr.write("Options:\n");
  process.stderr.write("  --shout   Print the line in uppercase.\n");
  process.stderr.write("  --help    Show this help message.\n");
}

function main() {
  const { flags, unknown } = parseFlags(process.argv);
  if (flags.has("--help")) {
    usage();
    process.exit(0);
  }
  if (unknown.length > 0) {
    process.stderr.write(`Unknown argument(s): ${unknown.join(", ")}\n`);
    usage();
    process.exit(1);
  }
  console.log(renderLine(flags.has("--shout")));
}

main();
