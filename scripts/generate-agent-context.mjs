/**
 * Generates the machine-derived reference files for the Latty Claude Code plugin (`agents/`).
 *
 * Sources (all build outputs — run `pnpm build` first):
 *   packages/web/custom-elements.json   → slots, events, CSS parts/properties, descriptions
 *   packages/web/dist/manifest.json     → normalized props (type, options, default)
 *   packages/tokens/dist/{tokens.json,semantic.css}
 *   packages/react-native/src/components/<Name>/<Name>.types.ts
 *
 * Output (committed, never hand-edited):
 *   agents/references/web/<tag>.md, agents/references/web/INDEX.md
 *   agents/references/tokens.md
 *   agents/references/react-native/<Name>.md, agents/references/react-native/INDEX.md
 *   agents/references/manifest.json   (machine-readable catalog for tooling)
 *
 * Usage: node scripts/generate-agent-context.mjs [--check]
 *   --check  exit 1 if generated files differ from what is committed (for CI).
 */

import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { logger } from '@latty-ds/utils';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'agents/references');
const check = process.argv.includes('--check');

const read = (p) => readFileSync(join(root, p), 'utf8');
const json = (p) => JSON.parse(read(p));

for (const p of [
  'packages/web/custom-elements.json',
  'packages/web/dist/manifest.json',
  'packages/tokens/dist/tokens.json',
  'packages/tokens/dist/semantic.css'
]) {
  if (!existsSync(join(root, p))) {
    logger.error(`Missing ${p} — run \`pnpm build\` first.`);
    process.exit(1);
  }
}

const version = json('packages/web/package.json').version;
const files = new Map(); // relative path (under agents/references) → content

const pascal = (tag) =>
  tag
    .replace(/^lt-/, '')
    .split('-')
    .map((s) => s[0].toUpperCase() + s.slice(1))
    .join('');
const esc = (s = '') => String(s).replace(/\|/g, '\\|').replace(/\n+/g, ' ').trim();
const oneLine = (s = '') => esc(s).replace(/\s+/g, ' ');
const firstSentence = (s = '') => {
  const t = oneLine(s);
  const m = t.match(/^(.+?[.!?])(\s|$)/);
  return m ? m[1] : t;
};
const table = (head, rows) =>
  [
    `| ${head.join(' | ')} |`,
    `| ${head.map(() => '---').join(' | ')} |`,
    ...rows.map((r) => `| ${r.join(' | ')} |`)
  ].join('\n');

/* ───────────────────────── Web components ───────────────────────── */

const cem = json('packages/web/custom-elements.json');
const manifest = json('packages/web/dist/manifest.json');

const components = [];
for (const mod of cem.modules) {
  for (const d of mod.declarations ?? []) {
    if (!d.tagName) continue;
    // module path "src/components/select/select.ts" → entry "select" (maps to the `@latty-ds/web/<entry>` export)
    const entry = mod.path.match(/components\/([^/]+)\//)?.[1] ?? null;
    components.push({ tag: d.tagName, entry, decl: d });
  }
}
components.sort((a, b) => a.tag.localeCompare(b.tag));

// Docs page slugs, keyed by the mdx file name (e.g. "select" → "/components/select").
const docSlugs = new Map();
for (const f of readdirSync(join(root, 'docs/content/components'))) {
  if (!f.endsWith('.mdx')) continue;
  const slug = read(`docs/content/components/${f}`).match(/^slug:\s*(\S+)/m)?.[1];
  if (slug) docSlugs.set(f.replace(/\.mdx$/, ''), slug);
}

const manifestJson = { version, web: [], reactNative: [] };

for (const { tag, entry, decl } of components) {
  const props = manifest[tag]?.members ?? [];
  const react = pascal(tag);
  const lines = [];
  lines.push(`# \`<${tag}>\``, '');
  lines.push(oneLine(decl.description) || '_No description._', '');
  lines.push(
    table(
      ['', ''],
      [
        ['Tag', `\`${tag}\``],
        [
          'Side-effect import',
          entry ? `\`import '@latty-ds/web/${entry}'\`` : "`import '@latty-ds/web'` (registers everything)"
        ],
        ['React wrapper', `\`import { ${react} } from '@latty-ds/react'\``],
        ['Extends', decl.superclass?.name ? `\`${decl.superclass.name}\`` : '—']
      ]
    ),
    ''
  );

  if (props.length) {
    lines.push('## Properties / attributes', '');
    lines.push(
      table(
        ['Name', 'Type', 'Default', 'Description'],
        props.map((p) => {
          const type =
            p.type === 'select' && p.options?.length
              ? p.options.map((o) => `\`${o}\``).join(' \\| ')
              : p.type === 'complex'
                ? `\`${esc(p.valueType ?? 'object')}\` (JS property only)`
                : `\`${p.type}\``;
          const def =
            p.default === '' || p.default === undefined
              ? '—'
              : `\`${esc(typeof p.default === 'string' && p.type !== 'complex' ? JSON.stringify(p.default) : p.default)}\``;
          return [`\`${p.name}\``, type, def, oneLine(p.description) || '—'];
        })
      ),
      ''
    );
    const complex = props.filter((p) => p.shape?.length);
    for (const p of complex) {
      lines.push(`### \`${p.name}\` shape`, '');
      lines.push(
        table(
          ['Key', 'Type', 'Description'],
          p.shape.map((s) => [`\`${s.name}\``, `\`${esc(s.type)}\``, oneLine(s.description) || '—'])
        ),
        ''
      );
    }
  }

  if (decl.events?.length) {
    lines.push('## Events', '');
    lines.push(
      table(
        ['Event', 'Detail', 'Description'],
        decl.events.map((e) => [`\`${e.name}\``, `\`${esc(e.type?.text ?? 'Event')}\``, oneLine(e.description) || '—'])
      ),
      ''
    );
  }
  if (decl.slots?.length) {
    lines.push('## Slots', '');
    lines.push(
      table(
        ['Slot', 'Description'],
        decl.slots.map((s) => [s.name ? `\`${s.name}\`` : '_(default)_', oneLine(s.description) || '—'])
      ),
      ''
    );
  }
  if (decl.cssParts?.length) {
    lines.push('## CSS parts', '', 'Style with `lt-x::part(name)` from outside the shadow root.', '');
    lines.push(
      table(
        ['Part', 'Description'],
        decl.cssParts.map((s) => [`\`${s.name}\``, oneLine(s.description) || '—'])
      ),
      ''
    );
  }
  if (decl.cssProperties?.length) {
    lines.push('## CSS custom properties', '');
    lines.push(
      table(
        ['Property', 'Default', 'Description'],
        decl.cssProperties.map((s) => [
          `\`${s.name}\``,
          s.default ? `\`${esc(s.default)}\`` : '—',
          oneLine(s.description) || '—'
        ])
      ),
      ''
    );
  }
  const slug = docSlugs.get(entry) ?? docSlugs.get(tag.replace(/^lt-/, ''));
  if (slug) lines.push(`_Docs: https://latty-ds.com${slug}_`, '');
  files.set(`web/${tag}.md`, lines.join('\n'));

  manifestJson.web.push({
    tag,
    entry,
    react,
    description: firstSentence(decl.description),
    props: props.map((p) => ({ name: p.name, type: p.type, options: p.options, default: p.default })),
    events: (decl.events ?? []).map((e) => e.name),
    slots: (decl.slots ?? []).map((s) => s.name || 'default')
  });
}

files.set(
  'web/INDEX.md',
  [
    `# Web component index (@latty-ds/web v${version})`,
    '',
    `${components.length} custom elements. Open \`<tag>.md\` in this folder for the full contract (props, events, slots, parts).`,
    '',
    table(
      ['Tag', 'React', 'Summary', 'Events'],
      components.map(({ tag, decl }) => [
        `[\`${tag}\`](./${tag}.md)`,
        `\`${pascal(tag)}\``,
        firstSentence(decl.description) || '—',
        (decl.events ?? []).map((e) => `\`${e.name}\``).join(', ') || '—'
      ])
    ),
    ''
  ].join('\n')
);

/* ───────────────────────── Tokens ───────────────────────── */

const tokens = json('packages/tokens/dist/tokens.json');
const semantic = read('packages/tokens/dist/semantic.css');
const semVars = [...semantic.matchAll(/(--lt-[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]);
// Dark overrides are emitted in a second block; dedupe by name, keeping the light-mode (first) mapping.
const seen = new Set();
const semUnique = semVars.filter(([n]) => (seen.has(n) ? false : seen.add(n)));
const groups = {};
for (const [name, val] of semUnique) {
  const g = name.split('-')[3]; // --lt-<group>-…
  (groups[g] ??= []).push([name, val]);
}

const tl = [`# Design tokens (@latty-ds/tokens v${version})`, ''];
tl.push(
  'Always prefer **semantic tokens** (role-based, flip automatically in dark mode) over raw palette steps. Raw `--lt-color-<name>-<50..900>` exist but are for token authoring, not component/app styling.',
  ''
);
tl.push('## Semantic tokens (`--lt-<group>-<role>`)', '');
for (const [g, vars] of Object.entries(groups)) {
  tl.push(
    `### ${g}`,
    '',
    table(
      ['Variable', 'Light value'],
      vars.map(([n, v]) => [`\`${n}\``, `\`${esc(v)}\``])
    ),
    ''
  );
}

const colorNames = Object.keys(tokens.color ?? {});
tl.push(
  '## Palette',
  '',
  `Colors: ${colorNames.map((c) => `\`${c}\``).join(', ')}. Each has steps 50, 100–900 → \`--lt-color-<name>-<step>\`.`,
  ''
);
tl.push(
  table(
    ['Color', '500 (base)'],
    colorNames.map((c) => [`\`${c}\``, `\`${tokens.color[c]?.['500'] ?? '—'}\``])
  ),
  ''
);

if (tokens.spacing?.rem) {
  tl.push('## Spacing', '', 'Rem scale: `--lt-spacing-<n>`; px scale: `--lt-spacing-px-<n>`.', '');
  tl.push(
    table(
      ['Token', 'Value'],
      Object.entries(tokens.spacing.rem).map(([k, v]) => [`\`--lt-spacing-${k}\``, `\`${v}\``])
    ),
    ''
  );
}
for (const key of Object.keys(tokens).filter((k) => !['color', 'spacing', 'semantic', 'semanticDark'].includes(k))) {
  const v = tokens[key];
  if (v && typeof v === 'object') {
    tl.push(`## ${key}`, '', '```json', JSON.stringify(v, null, 2), '```', '');
  }
}
files.set('tokens.md', tl.join('\n'));

/* ───────────────────────── React Native ───────────────────────── */

const rnDir = 'packages/react-native/src/components';
const rnNames = readdirSync(join(root, rnDir), { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();
const rnRows = [];
for (const name of rnNames) {
  const typesFile = join(root, rnDir, name, `${name}.types.ts`);
  if (!existsSync(typesFile)) continue;
  const src = readFileSync(typesFile, 'utf8').trim();
  const doc = src.match(/\/\*\*([\s\S]*?)\*\/\s*export (?:interface|type) \w+Props/);
  const summary = doc ? firstSentence(doc[1].replace(/^\s*\*\s?/gm, ' ')) : '';
  files.set(
    `react-native/${name}.md`,
    [
      `# \`<${name}>\` (React Native)`,
      '',
      `\`import { ${name} } from '@latty-ds/react-native'\``,
      '',
      'Authoritative prop types (verbatim from the package source):',
      '',
      '```ts',
      src,
      '```',
      ''
    ].join('\n')
  );
  rnRows.push([`[\`${name}\`](./${name}.md)`, summary || '—']);
  manifestJson.reactNative.push({ name, description: summary });
}
files.set(
  'react-native/INDEX.md',
  [
    `# React Native component index (@latty-ds/react-native v${version})`,
    '',
    `${rnRows.length} components. Wrap the app in \`<LattyProvider>\`; read the theme with \`useLatty()\`. Props are plain React props — there are no \`lt-*\` elements or CSS variables on native.`,
    '',
    table(['Component', 'Summary'], rnRows),
    ''
  ].join('\n')
);

files.set('manifest.json', JSON.stringify(manifestJson, null, 2) + '\n');

/* ───────────────────────── Plugin manifests (version sync) ───────────────────────── */

// The plugin ships in lockstep with the public packages, so its version is derived — never hand-edited.
const syncVersion = (rel, mutate) => {
  const f = join(root, rel);
  const j = JSON.parse(readFileSync(f, 'utf8'));
  mutate(j);
  return [f, JSON.stringify(j, null, 2) + '\n'];
};
const manifests = [
  syncVersion('agents/.claude-plugin/plugin.json', (j) => (j.version = version)),
  syncVersion('.claude-plugin/marketplace.json', (j) => j.plugins.forEach((p) => (p.version = version)))
];

/* ───────────────────────── Write / check ───────────────────────── */

const header = `<!-- GENERATED by scripts/generate-agent-context.mjs — do not edit. Run \`pnpm codegen:agents\`. -->\n\n`;
const outputs = new Map([...files].map(([p, c]) => [p, p.endsWith('.json') ? c : header + c]));

if (check) {
  let stale = false;
  for (const [p, c] of outputs) {
    const f = join(out, p);
    if (!existsSync(f) || readFileSync(f, 'utf8') !== c) {
      logger.error(`stale: agents/references/${p}`);
      stale = true;
    }
  }
  for (const [f, c] of manifests) {
    if (readFileSync(f, 'utf8') !== c) {
      logger.error(`stale version: ${f.replace(root + '/', '')}`);
      stale = true;
    }
  }
  if (stale) {
    logger.error('Run `pnpm codegen:agents` and commit the result.');
    process.exit(1);
  }
} else {
  rmSync(out, { recursive: true, force: true });
  for (const [p, c] of outputs) {
    const f = join(out, p);
    mkdirSync(dirname(f), { recursive: true });
    writeFileSync(f, c, 'utf8');
  }
  for (const [f, c] of manifests) writeFileSync(f, c, 'utf8');
  logger.success(`Wrote ${outputs.size} files to agents/references/ (v${version})`);
}
