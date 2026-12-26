#!/usr/bin/env node
// Checks prep/registry.json against the MDX pages in prep/, so a new JD or topic cannot
// ship with a broken link, a missing header or a project the registry does not know.
//
//   node scripts/check-prep-registry.mjs        (or: yarn check:prep)
//
// Optional, never committed: prep/.denylist.local, one word or phrase per line (# for comments).
// Any of them found in prep/ fails the check, for names that must not reach the public repo.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const PREP = path.join(ROOT, 'prep');
const errors = [];
const warnings = [];
const fail = (msg) => errors.push(msg);

const registry = JSON.parse(fs.readFileSync(path.join(PREP, 'registry.json'), 'utf8'));
const PRIORITIES = ['P0 — Cốt lõi', 'P1 — Điểm ăn tiền', 'P2 — Mở rộng'];
const LEVELS = ['Mid', 'Senior', 'Principal', 'Mid → Principal', 'Senior → Principal'];
const VISIBILITY = ['public', 'own', 'former-employer'];
const JD_STATUS = ['active', 'done', 'withdrawn'];

if (registry.schemaVersion !== 2) fail(`schemaVersion must be 2, found ${registry.schemaVersion}`);
if (!/^\d{4}-\d{2}-\d{2}$/.test(registry.updatedAt ?? '')) fail('updatedAt must be YYYY-MM-DD');

const dupes = (list, what) => {
  const seen = new Set();
  for (const x of list) {
    if (seen.has(x)) fail(`duplicate ${what}: ${x}`);
    seen.add(x);
  }
  return seen;
};
const projectNames = dupes((registry.projects ?? []).map((p) => p.name), 'project name');
for (const p of registry.projects ?? []) {
  if (!VISIBILITY.includes(p.visibility)) fail(`project "${p.name}": visibility must be one of ${VISIBILITY.join(', ')}`);
}
const jdIds = dupes(registry.jds.map((j) => j.id), 'JD id');
const topicIds = dupes(registry.topics.map((t) => t.id), 'topic id');

for (const jd of registry.jds) {
  for (const key of ['company', 'role', 'shortName', 'docPath', 'addedAt']) {
    if (!jd[key]) fail(`JD ${jd.id}: missing ${key}`);
  }
  for (const t of jd.topicIds) {
    if (!topicIds.has(t)) fail(`JD ${jd.id}: topicIds names unknown topic ${t}`);
    const topic = registry.topics.find((x) => x.id === t);
    if (topic && !topic.jds.includes(jd.id)) fail(`topic ${t} is in JD ${jd.id} topicIds but does not list it in jds`);
  }
  if (!Array.isArray(jd.gaps)) warnings.push(`JD ${jd.id}: no gaps list`);
  if (!JD_STATUS.includes(jd.status)) fail(`JD ${jd.id}: status must be one of ${JD_STATUS.join(', ')}`);
  if (jd.statusUpdatedAt && !/^\d{4}-\d{2}-\d{2}$/.test(jd.statusUpdatedAt)) fail(`JD ${jd.id}: statusUpdatedAt must be YYYY-MM-DD`);
  if (jd.header) {
    if (!PRIORITIES.includes(jd.header.priority)) fail(`JD ${jd.id}: header.priority is not one of ${PRIORITIES.join(' | ')}`);
    if (!LEVELS.includes(jd.header.level)) fail(`JD ${jd.id}: header.level is not one of ${LEVELS.join(' | ')}`);
  }
}

for (const t of registry.topics) {
  for (const key of ['title', 'pillar', 'path', 'stacks', 'projects', 'priority', 'level', 'readMinutes']) {
    if (t[key] === undefined) fail(`topic ${t.id}: missing ${key}`);
  }
  if (!PRIORITIES.includes(t.priority)) fail(`topic ${t.id}: priority is not one of ${PRIORITIES.join(' | ')}`);
  if (!LEVELS.includes(t.level)) fail(`topic ${t.id}: level is not one of ${LEVELS.join(' | ')}`);
  if (!Number.isInteger(t.readMinutes) || t.readMinutes <= 0) fail(`topic ${t.id}: readMinutes must be a positive integer`);
  for (const jd of t.jds) {
    if (!jdIds.has(jd)) fail(`topic ${t.id}: jds names unknown JD ${jd}`);
    const j = registry.jds.find((x) => x.id === jd);
    if (j && !j.topicIds.includes(t.id)) fail(`topic ${t.id} lists JD ${jd}, but that JD's topicIds leave it out`);
  }
  for (const p of t.projects) {
    if (!projectNames.has(p)) fail(`topic ${t.id}: project "${p}" is not in the projects list`);
  }
}

// Walk the MDX pages: route of each page, and the id its TopicHeader uses.
const walk = (dir) =>
  fs.readdirSync(dir, {withFileTypes: true}).flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? walk(full) : e.name.endsWith('.mdx') ? [full] : [];
  });
const pages = new Map(); // route -> file
const headerIds = new Map(); // header id -> file
for (const file of walk(PREP)) {
  const src = fs.readFileSync(file, 'utf8');
  const front = src.match(/^---\n([\s\S]*?)\n---/);
  const field = (k) => front?.[1].match(new RegExp(`^${k}:\\s*"?([^"\\n]+)"?`, 'm'))?.[1].trim();
  const rel = path.relative(PREP, file);
  const dir = path.dirname(rel).split(path.sep).filter((s) => s !== '.').map((s) => s.replace(/^\d+-/, ''));
  const slug = field('slug');
  const docId = field('id') ?? path.basename(file, '.mdx').replace(/^\d+-/, '');
  const route = slug ? path.posix.join('/prep', slug) : '/' + ['prep', ...dir, docId].join('/');
  pages.set(route.replace(/\/$/, '') || '/prep', rel);
  const header = src.match(/<TopicHeader\s+id="([^"]+)"/);
  if (header) {
    if (headerIds.has(header[1])) fail(`TopicHeader id ${header[1]} used in ${headerIds.get(header[1])} and ${rel}`);
    headerIds.set(header[1], rel);
    const known = topicIds.has(header[1]) || registry.jds.some((j) => `jd-${j.id}` === header[1]);
    if (!known) fail(`${rel}: TopicHeader id "${header[1]}" is not a topic id or "jd-" + a JD id in the registry`);
  } else if (!slug) {
    fail(`${rel}: no <TopicHeader id="..."> (every page except the dashboard needs one)`);
  }
}
for (const t of registry.topics) {
  if (!pages.has(t.path)) fail(`topic ${t.id}: path ${t.path} matches no page in prep/`);
  if (!headerIds.has(t.id)) fail(`topic ${t.id}: no page uses <TopicHeader id="${t.id}">`);
}
for (const jd of registry.jds) {
  if (!pages.has(jd.docPath)) fail(`JD ${jd.id}: docPath ${jd.docPath} matches no page in prep/`);
}

// CV version named by a JD: must be a version in tools/cv/cv.json (or in the git-ignored
// tools/cv/versions.private.json, which only local builds read).
const cvJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'cv', 'cv.json'), 'utf8'));
const cvIds = new Set(cvJson.versions.map((v) => v.id));
const privateCv = path.join(ROOT, 'tools', 'cv', 'versions.private.json');
if (fs.existsSync(privateCv)) {
  const data = JSON.parse(fs.readFileSync(privateCv, 'utf8'));
  for (const v of data.versions ?? data) cvIds.add(v.id);
}
for (const jd of registry.jds) {
  if (!jd.cvVersion) continue;
  if (!cvIds.has(jd.cvVersion)) fail(`JD ${jd.id}: cvVersion ${jd.cvVersion} is not a version in tools/cv/cv.json`);
  const v = cvJson.versions.find((x) => x.id === jd.cvVersion);
  if (v?.publish) fail(`JD ${jd.id}: cvVersion ${jd.cvVersion} is the published /cv version; give the JD its own version`);
  if (jd.status === 'active' && !cvJson.versions.some((x) => x.id === jd.cvVersion)) {
    fail(`JD ${jd.id}: an active JD's CV is built on deploy, so its version must be in cv.json, not only in the private file`);
  }
}

// Local denylist.
const denyFile = path.join(PREP, '.denylist.local');
if (fs.existsSync(denyFile)) {
  const words = fs.readFileSync(denyFile, 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
  const files = [...walk(PREP), path.join(PREP, 'registry.json')];
  for (const file of files) {
    const text = fs.readFileSync(file, 'utf8').toLowerCase();
    for (const w of words) {
      if (text.includes(w.toLowerCase())) fail(`${path.relative(ROOT, file)}: contains a denylisted term (line ${words.indexOf(w) + 1} of prep/.denylist.local)`);
    }
  }
}

for (const w of warnings) console.warn(`warning: ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`error: ${e}`);
  console.error(`\nprep registry check failed: ${errors.length} problem(s).`);
  process.exit(1);
}
console.log(`prep registry OK: ${registry.jds.length} JD, ${registry.topics.length} topics, ${pages.size} pages.`);
