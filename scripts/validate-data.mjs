import { readdir, readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const warnings = [];
const validCategories = new Set([
  "gaming-industry",
  "platforms-hardware",
  "game-specific-tracking",
  "studios-publishers",
  "ai-game-development",
  "legal-consumer-rights",
  "physical-media-preservation",
  "entertainment-media",
]);
const validStatuses = new Set([
  "confirmed",
  "reported",
  "disputed",
  "unverified",
  "speculation",
  "resolved",
]);
const validConfidence = new Set(["high", "medium", "low"]);

async function jsonFiles(directory) {
  const absolute = join(root, directory);
  let entries;
  try {
    entries = await readdir(absolute, { withFileTypes: true });
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }

  const files = [];
  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await jsonFiles(path)));
    else if (entry.isFile() && entry.name.endsWith(".json")) files.push(path);
  }
  return files;
}

async function readJson(path) {
  try {
    return JSON.parse(await readFile(join(root, path), "utf8"));
  } catch (error) {
    errors.push(`${path}: ${error.message}`);
    return null;
  }
}

function isDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

function requireString(record, key, path) {
  if (typeof record?.[key] !== "string" || record[key].trim() === "") {
    errors.push(`${path}: missing required string "${key}"`);
  }
}

function requireArray(record, key, path) {
  if (!Array.isArray(record?.[key])) errors.push(`${path}: "${key}" must be an array`);
}

function uniqueIds(records, label) {
  const ids = new Set();
  for (const [index, record] of records.entries()) {
    const path = `${label}[${index}]`;
    requireString(record, "id", path);
    if (typeof record?.id !== "string") continue;
    if (ids.has(record.id)) errors.push(`${path}: duplicate id "${record.id}"`);
    ids.add(record.id);
  }
  return ids;
}

async function main() {
  const dataFiles = await jsonFiles("data");
  const sourceFiles = await jsonFiles("sources");
  const schemaFiles = await jsonFiles("schemas");
  const allData = [];
  for (const file of [...dataFiles, ...sourceFiles, ...schemaFiles]) {
    const value = await readJson(file);
    if (value !== null) allData.push({ file, value });
  }

  const sourcesDocument = allData.find(({ file }) => file === "sources/source-index.json")?.value;
  const sources = Array.isArray(sourcesDocument) ? sourcesDocument : [];
  if (!Array.isArray(sourcesDocument)) errors.push("sources/source-index.json must contain an array");
  uniqueIds(sources, "sources/source-index.json");
  const sourceIds = new Set(sources.map((source) => source?.id).filter(Boolean));

  for (const source of sources) {
    requireString(source, "title", "sources/source-index.json");
    requireString(source, "publisher", "sources/source-index.json");
    requireString(source, "sourceType", "sources/source-index.json");
    requireArray(source, "recordsReferenced", "sources/source-index.json");
    if (source?.dateAccessed && !isDate(source.dateAccessed)) {
      errors.push(`source ${source.id}: invalid dateAccessed "${source.dateAccessed}"`);
    }
    if (source?.publicationDate && !isDate(source.publicationDate)) {
      errors.push(`source ${source.id}: invalid publicationDate "${source.publicationDate}"`);
    }
    if (source?.url !== null && source?.url !== undefined) {
      try {
        new URL(source.url);
      } catch {
        errors.push(`source ${source.id}: invalid URL "${source.url}"`);
      }
    } else if (typeof source?.repositoryPath !== "string" || source.repositoryPath.length === 0) {
      errors.push(`source ${source.id}: provide a URL or repositoryPath`);
    }
  }

  const notes = allData.find(({ file }) => file === "data/handoff-notes.json")?.value;
  if (!Array.isArray(notes)) errors.push("data/handoff-notes.json must contain an array");
  const noteIds = uniqueIds(Array.isArray(notes) ? notes : [], "data/handoff-notes.json");
  for (const note of Array.isArray(notes) ? notes : []) {
    requireString(note, "title", "data/handoff-notes.json");
    requireString(note, "summary", "data/handoff-notes.json");
    requireArray(note, "sourceIds", "data/handoff-notes.json");
    requireArray(note, "caveats", "data/handoff-notes.json");
    requireString(note, "tag", "data/handoff-notes.json");
    requireString(note, "statusLabel", "data/handoff-notes.json");
    if (!validCategories.has(note?.category)) errors.push(`handoff note ${note.id}: invalid category "${note?.category}"`);
    if (!validStatuses.has(note?.status)) errors.push(`handoff note ${note.id}: invalid status "${note?.status}"`);
    if (!validConfidence.has(note?.confidence)) errors.push(`handoff note ${note.id}: invalid confidence "${note?.confidence}"`);
    if (!isDate(note?.asOf)) errors.push(`handoff note ${note.id}: invalid asOf date "${note?.asOf}"`);
    if (note?.evidenceType !== "project-handoff") errors.push(`handoff note ${note.id}: invalid evidenceType "${note?.evidenceType}"`);
    if (!["not-independently-verified", "audited"].includes(note?.verification)) {
      errors.push(`handoff note ${note.id}: invalid verification "${note?.verification}"`);
    }
    if (!Array.isArray(note?.sourceIds) || note.sourceIds.length === 0) {
      errors.push(`handoff note ${note?.id}: at least one source is required`);
    }
    if (note?.verification === "not-independently-verified" && note?.confidence === "high") {
      warnings.push(`handoff note ${note.id}: high confidence conflicts with its unverified label`);
    }
    for (const id of note?.sourceIds ?? []) {
      if (!sourceIds.has(id)) errors.push(`handoff note ${note.id}: missing source "${id}"`);
    }
  }

  const eventFiles = allData.filter(({ file }) => file.startsWith("data/events/") && file.endsWith(".json"));
  const events = eventFiles.flatMap(({ value }) => Array.isArray(value) ? value : [value]);
  const eventIds = uniqueIds(events, "event records");
  const titleKeys = new Map();
  for (const event of events) {
    requireString(event, "title", "event record");
    requireString(event, "summary", `event ${event?.id ?? "unknown"}`);
    requireArray(event, "sources", `event ${event?.id ?? "unknown"}`);
    requireArray(event, "related_records", `event ${event?.id ?? "unknown"}`);
    if (!validCategories.has(event?.category)) errors.push(`event ${event?.id}: invalid category "${event?.category}"`);
    if (!validStatuses.has(event?.status)) errors.push(`event ${event?.id}: invalid status "${event?.status}"`);
    if (!validConfidence.has(event?.confidence)) errors.push(`event ${event?.id}: invalid confidence "${event?.confidence}"`);
    if (!Array.isArray(event?.sources) || event.sources.length === 0) {
      errors.push(`event ${event?.id}: at least one source is required`);
    }
    if (!isDate(event?.date_added)) errors.push(`event ${event?.id}: invalid date_added "${event?.date_added}"`);
    if (!isDate(event?.last_updated)) errors.push(`event ${event?.id}: invalid last_updated "${event?.last_updated}"`);
    if (event?.event_date !== null && event?.event_date !== undefined && !isDate(event.event_date)) {
      errors.push(`event ${event?.id}: invalid event_date "${event.event_date}"`);
    }
    if (event?.date_precision === "exact" && !event?.event_date) {
      errors.push(`event ${event?.id}: exact date_precision requires event_date`);
    }
    for (const id of event?.sources ?? []) {
      if (!sourceIds.has(id)) errors.push(`event ${event?.id}: missing source "${id}"`);
    }
    for (const id of event?.related_records ?? []) {
      if (!eventIds.has(id)) errors.push(`event ${event?.id}: missing related event "${id}"`);
    }
    if (typeof event?.title === "string") {
      const key = `${event.category}:${event.title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()}`;
      if (titleKeys.has(key)) {
        warnings.push(`possible duplicate event title "${event.title}" in ${titleKeys.get(key)} and ${event.id}`);
      } else {
        titleKeys.set(key, event.id);
      }
    }
  }

  for (const source of sources) {
    for (const id of source?.recordsReferenced ?? []) {
      if (!eventIds.has(id) && !noteIds.has(id)) {
        errors.push(`source ${source.id}: references missing record "${id}"`);
      }
    }
  }

  if (process.argv.includes("--check-links")) {
    const urls = [...new Set(sources.map((source) => source?.url).filter(Boolean))];
    for (const url of urls) {
      try {
        const response = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(8000) });
        if (!response.ok) warnings.push(`source link returned HTTP ${response.status}: ${url}`);
      } catch (error) {
        warnings.push(`source link could not be checked (${error.message}): ${url}`);
      }
    }
  }

  for (const warning of warnings) console.warn(`WARNING: ${warning}`);
  for (const error of errors) console.error(`ERROR: ${error}`);
  if (errors.length) {
    console.error(`Validation failed with ${errors.length} error(s) and ${warnings.length} warning(s).`);
    process.exitCode = 1;
  } else {
    console.log(`Validation passed: ${events.length} event record(s), ${notes?.length ?? 0} handoff note(s), ${sources.length} source(s), ${warnings.length} warning(s).`);
  }
}

await main();
