import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";

const read = (file: string) => readFileSync(path.join(process.cwd(), "src", file), "utf8");

/** The page's only script. The security policy allows exactly this text and nothing else. */
export const clientScript = `${read("lib/calendar.js").replace("export function", "function")}\n${read("lib/client.js")}`.replace(/\r\n/g, "\n");
export const clientScriptHash = `'sha256-${createHash("sha256").update(clientScript).digest("base64")}'`;

export const styles = () =>
  read("styles/site.css")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/ ?([{};,]) ?/g, "$1")
    .trim();
