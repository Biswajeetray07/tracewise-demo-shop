// Reports this shop's crashes (with their logs) to Tracewise.
//
// The Tracewise SDK is not on npm yet, so it is loaded from a folder on this
// computer (TRACEWISE_SDK_DIR in .env). Without it the shop still runs; it just
// reports nothing. CI (GitHub Actions) never needs it.
import { execSync } from "node:child_process";
import path from "node:path";
import { pathToFileURL } from "node:url";
import type { ErrorRequestHandler, RequestHandler } from "express";

/** The parts of the SDK this shop uses */
interface TracewiseSdk {
  init(options: Record<string, unknown>): void;
  requestHandler(): RequestHandler;
  errorHandler(): ErrorRequestHandler;
}

/** The release is the git commit, so Tracewise knows exactly which code crashed. */
function currentCommit(): string {
  try {
    return execSync("git rev-parse HEAD", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
  } catch {
    return "dev";
  }
}

export async function loadTracewise(service: string): Promise<TracewiseSdk | null> {
  const apiKey = process.env["TRACEWISE_API_KEY"];
  const sdkDir = process.env["TRACEWISE_SDK_DIR"];
  if (!apiKey || !sdkDir) {
    console.log("Tracewise is off (set TRACEWISE_API_KEY and TRACEWISE_SDK_DIR in .env)");
    return null;
  }

  const entry = pathToFileURL(path.resolve(sdkDir, "dist/index.js")).href;
  const sdk = ((await import(entry)) as { default: TracewiseSdk }).default;
  const release = currentCommit();
  sdk.init({
    apiKey,
    endpoint: process.env["TRACEWISE_ENDPOINT"] ?? "http://localhost:4000",
    service,
    release,
    environment: "development",
  });
  console.log(`Tracewise on (release ${release.slice(0, 7)})`);
  return sdk;
}
