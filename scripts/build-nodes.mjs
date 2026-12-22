// Builds the REPOS list in index.html and the generated part of PORTFOLIO.md.
//
// The text comes from the main site's project list (TAK-Portfolio, data/projects.json), so a
// project's description, status, tags and link are written in one place only. data/nodes.json adds
// what that list doesn't have: the short name, the map category and the systems it links to. It
// also holds full entries for repos the main site doesn't list (older work and upstream forks).
//
// Usage: node scripts/build-nodes.mjs [path or URL of projects.json] [--check]
//   --check changes nothing and exits 1 when the page is out of date.

import { readFile, writeFile } from 'node:fs/promises';

const SOURCE = 'https://raw.githubusercontent.com/jpat-12/TAK-Portfolio/master/data/projects.json';
const STATUS = { active: 'active', wip: 'active', legacy: 'arch', docs: 'docs' };
const LABEL = { live: 'Live', active: 'Active', plan: 'Planning', docs: 'Docs', arch: 'Archive', fork: 'Upstream' };
const root = new URL('../', import.meta.url);

const args = process.argv.slice(2);
const check = args.includes('--check');
const source = args.find(a => !a.startsWith('--')) || SOURCE;

async function load(from) {
  if (!/^https?:/.test(from)) return JSON.parse(await readFile(from, 'utf8'));
  const res = await fetch(from);
  if (!res.ok) throw new Error(`${res.status} ${from}`);
  return res.json();
}

const problems = [];
const nodes = JSON.parse(await readFile(new URL('data/nodes.json', root), 'utf8'));
// An entry with no link is a private project. It is dropped here and never named in any output.
const listed = (await load(source)).filter(p => p.url);
const page = await readFile(new URL('index.html', root), 'utf8');
const portfolio = await readFile(new URL('PORTFOLIO.md', root), 'utf8');

const hubs = [...page.match(/const HUBS = \[([\s\S]*?)\n\];/)[1].matchAll(/\{id:'(\w+)',\s*name:'([^']+)'/g)]
  .map(([, id, name]) => ({ id, name }));

const repos = [];
for (const node of nodes) {
  let r = node;
  if (node.id) {
    const p = listed.find(x => x.id === node.id);
    if (!p) { problems.push(`${node.n}: "${node.id}" is not a public project on the main site`); continue; }
    if (!STATUS[p.status]) problems.push(`${node.n}: unknown status "${p.status}"`);
    r = { n: node.n, cat: node.cat, plat: node.plat, st: STATUS[p.status], hubs: node.hubs,
          tags: p.tags.slice(0, 4), url: p.url, d: p.description };
  }
  for (const h of r.hubs) if (!hubs.some(x => x.id === h)) problems.push(`${r.n}: unknown system "${h}"`);
  if (!LABEL[r.st]) problems.push(`${r.n}: unknown state "${r.st}"`);
  if (!/^https:\/\/github\.com\/jpat-12\//.test(r.url)) problems.push(`${r.n}: unexpected link ${r.url}`);
  // The page writes these into HTML as they are.
  if (/[<>]/.test([r.n, r.cat, r.plat, r.d, ...r.tags].join(' '))) problems.push(`${r.n}: text contains < or >`);
  repos.push(r);
}
for (const p of listed)
  if (!nodes.some(n => n.id === p.id)) problems.push(`"${p.id}" is on the main site but not in data/nodes.json`);

if (problems.length) {
  console.error(problems.map(p => '- ' + p).join('\n'));
  process.exit(1);
}

const list = 'const REPOS = [\n' + repos.map(r => '  ' + JSON.stringify(r) + ',').join('\n') + '\n];';
const newPage = page.replace(/const REPOS = \[\n[\s\S]*?\n\];/, () => list);

const cats = [...new Set(repos.map(r => r.cat))];
const states = Object.keys(LABEL).filter(st => repos.some(r => r.st === st));
const md = [
  `**${repos.length} repositories, ${hubs.length} shared systems.** ⑂ = upstream fork`, '',
  '## Shared systems', '', 'A repo rarely stands alone; most plug into one or more of these.', '',
  '| System | Repos that touch it |', '|---|---|',
  ...hubs.map(h => `| **${h.name}** | ${repos.filter(r => r.hubs.includes(h.id)).map(r => r.n).join(', ')} |`), '',
  '## Repositories', '',
  ...cats.flatMap(c => [`### ${c}`, '', ...repos.filter(r => r.cat === c)
    .map(r => `- ${r.st === 'fork' ? '⑂ ' : ''}**[${r.n}](${r.url})** (${LABEL[r.st]}): ${r.d}`), '']),
  '## Status', '', '| State | Count |', '|---|---|',
  ...states.map(st => `| ${LABEL[st]} | ${repos.filter(r => r.st === st).length} |`),
].join('\n');
const newPortfolio = portfolio.replace(/(<!-- generated:start -->\n)[\s\S]*?(\n<!-- generated:end -->)/, (_, a, b) => a + md + b);

const stale = newPage !== page || newPortfolio !== portfolio;
if (check) {
  console.log(stale ? 'Out of date: run node scripts/build-nodes.mjs' : 'Up to date.');
  process.exit(stale ? 1 : 0);
}
await writeFile(new URL('index.html', root), newPage);
await writeFile(new URL('PORTFOLIO.md', root), newPortfolio);
console.log(`${repos.length} repositories written.`);
