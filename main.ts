/**
 * Entry point for the make.fun bounty boost-x-daily-20261129-2300
 * ("Boost make.fun's newest posts on X").
 *
 * The grader runs `node /bot/main.ts` with Node 22 in a sandbox: no
 * network, the repository mounted read-only at /bot, an empty writable
 * /output and the working directory set to /. This script reads
 * POSTS.json from the repository, checks the list and writes a canonical
 * copy into the output directory, then exits 0 with a deterministic log.
 *
 * Local run (PowerShell):
 *   $env:MAKEFUN_BOT_DIR='.'; $env:MAKEFUN_OUTPUT_DIR='out'; node main.ts
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

/** The bounty accepts at most four posts, all from one X account. */
const MAX_POSTS = 4;

/**
 * https://x.com/<handle>/status/<id>, an optional query string allowed.
 * X's own pattern for a handle is [A-Za-z0-9_]{1,15}; the hyphen is
 * tolerated here so a legitimate address is never rejected on sight.
 */
const POST_PATTERN =
  /^https:\/\/x\.com\/([A-Za-z0-9_-]{1,20})\/status\/(\d{5,25})(?:\?\S*)?$/;

/** Where the grader keeps the output when no environment override is set. */
const DEFAULT_OUTPUT_DIR = "/output";

type PostsFile = {
  posts: string[];
};

function readPosts(pathname: string): PostsFile {
  let raw: string;
  try {
    raw = readFileSync(pathname, "utf8");
  } catch (error) {
    throw new Error(
      `cannot read POSTS.json at ${pathname}: ${(error as Error).message}`,
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (error) {
    throw new Error(`POSTS.json is not valid JSON: ${(error as Error).message}`);
  }

  if (typeof parsed !== "object" || parsed === null) {
    throw new Error("POSTS.json must be an object holding a posts array");
  }

  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    throw new Error("POSTS.json must contain a posts array");
  }

  return { posts: posts.map((entry) => String(entry)) };
}

function check(posts: string[]): { problem: string | null; account: string } {
  if (posts.length > MAX_POSTS) {
    return {
      problem: `at most ${MAX_POSTS} posts may be entered, POSTS.json holds ${posts.length}`,
      account: "",
    };
  }

  const handles = new Set<string>();
  for (const post of posts) {
    const match = POST_PATTERN.exec(post);
    if (match === null) {
      return { problem: `not an x.com status address: ${post}`, account: "" };
    }
    handles.add(match[1].toLowerCase());
  }

  if (handles.size > 1) {
    return {
      problem: `every post must come from one X account, found: ${[...handles].join(", ")}`,
      account: "",
    };
  }

  return { problem: null, account: [...handles][0] ?? "" };
}

function main(): number {
  const botDir =
    process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;

  const { posts } = readPosts(join(botDir, "POSTS.json"));

  const { problem, account } = check(posts);
  if (problem !== null) {
    console.error(`boostx: ${problem}`);
    return 1;
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(
    join(outputDir, "POSTS.json"),
    `${JSON.stringify({ posts }, null, 2)}\n`,
    "utf8",
  );

  console.log("boostx entry: boost-x-daily-20261129-2300");
  console.log(`read POSTS.json: ${posts.length} post(s)`);
  console.log(`one X account: ${account === "" ? "none listed yet" : account}`);
  console.log("wrote POSTS.json to the output directory");
  console.log("done");
  return 0;
}

try {
  process.exitCode = main();
} catch (error) {
  console.error(`boostx: ${(error as Error).message}`);
  process.exitCode = 1;
}
