#!/usr/bin/env node
/**
 * setup-design.js
 *
 * Interactive setup for the project design system.
 * Run via: npm run setup:design
 *
 * What it does:
 *   1. Asks for a CSS custom property prefix (e.g. --myapp-, --ds-)
 *   2. Lets you pick a pre-built design system from awesome-design-md
 *      or skip to fill DESIGN.md manually
 *   3. Downloads DESIGN.md + preview files for the chosen system
 *   4. Injects the design system tokens into app/styles/tokens.css
 *   5. Updates DESIGN.md placeholder prefix references
 */

const https = require('https');
const fs = require('fs');
const path = require('path');
const readline = require('readline');

const ROOT = path.join(__dirname, '..');
const TOKENS_CSS = path.join(ROOT, 'app', 'styles', 'tokens.css');
const DESIGN_MD = path.join(ROOT, 'DESIGN.md');
const REPO_BASE = 'https://raw.githubusercontent.com/VoltAgent/awesome-design-md/main/design-md';

// ─── Helpers ──────────────────────────────────────────────────────────────────

// Non-TTY fix: readline buffers all piped stdin on the first read and loses it
// for subsequent rl.question() calls. Pre-read the full stdin when not a TTY.
let _pipeAnswers = null;
let _pipeIndex = 0;

function readAllStdin() {
  if (process.stdin.isTTY) return Promise.resolve();
  return new Promise((resolve) => {
    let data = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (chunk) => { data += chunk; });
    process.stdin.on('end', () => {
      _pipeAnswers = data.split('\n').map((l) => l.trim());
      resolve();
    });
    process.stdin.resume();
  });
}

function ask(rl, question) {
  if (_pipeAnswers !== null) {
    const answer = _pipeAnswers[_pipeIndex] ?? '';
    _pipeIndex++;
    process.stdout.write(question + answer + '\n');
    return Promise.resolve(answer);
  }
  return new Promise((resolve) => rl.question(question, resolve));
}

function fetchText(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        return fetchText(res.headers.location).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
      }
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

function writeFile(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, 'utf8');
}

// ─── Design system list ────────────────────────────────────────────────────────

// Grouped list from awesome-design-md (58 systems as of the last check).
// Slug must match the folder name in the repo.
const DESIGN_SYSTEMS = [
  // AI & Machine Learning
  { slug: 'claude',       name: 'Claude (Anthropic)' },
  { slug: 'cohere',       name: 'Cohere' },
  { slug: 'elevenlabs',   name: 'ElevenLabs' },
  { slug: 'minimax',      name: 'Minimax' },
  { slug: 'mistral-ai',   name: 'Mistral AI' },
  { slug: 'ollama',       name: 'Ollama' },
  { slug: 'opencode-ai',  name: 'OpenCode AI' },
  { slug: 'replicate',    name: 'Replicate' },
  { slug: 'runwayml',     name: 'RunwayML' },
  { slug: 'together-ai',  name: 'Together AI' },
  { slug: 'voltagent',    name: 'VoltAgent' },
  { slug: 'xai',          name: 'xAI (Grok)' },
  // Developer Tools
  { slug: 'cursor',       name: 'Cursor' },
  { slug: 'expo',         name: 'Expo' },
  { slug: 'linear',       name: 'Linear' },
  { slug: 'lovable',      name: 'Lovable' },
  { slug: 'mintlify',     name: 'Mintlify' },
  { slug: 'posthog',      name: 'PostHog' },
  { slug: 'raycast',      name: 'Raycast' },
  { slug: 'resend',       name: 'Resend' },
  { slug: 'sentry',       name: 'Sentry' },
  { slug: 'supabase',     name: 'Supabase' },
  { slug: 'superhuman',   name: 'Superhuman' },
  { slug: 'vercel',       name: 'Vercel' },
  { slug: 'warp',         name: 'Warp' },
  { slug: 'zapier',       name: 'Zapier' },
  // Infrastructure & Cloud
  { slug: 'clickhouse',   name: 'ClickHouse' },
  { slug: 'composio',     name: 'Composio' },
  { slug: 'hashicorp',    name: 'HashiCorp' },
  { slug: 'mongodb',      name: 'MongoDB' },
  { slug: 'sanity',       name: 'Sanity' },
  { slug: 'stripe',       name: 'Stripe' },
  // Design & Productivity
  { slug: 'airtable',     name: 'Airtable' },
  { slug: 'cal-com',      name: 'Cal.com' },
  { slug: 'clay',         name: 'Clay' },
  { slug: 'figma',        name: 'Figma' },
  { slug: 'framer',       name: 'Framer' },
  { slug: 'intercom',     name: 'Intercom' },
  { slug: 'miro',         name: 'Miro' },
  { slug: 'notion',       name: 'Notion' },
  { slug: 'pinterest',    name: 'Pinterest' },
  { slug: 'webflow',      name: 'Webflow' },
  // Fintech & Crypto
  { slug: 'coinbase',     name: 'Coinbase' },
  { slug: 'kraken',       name: 'Kraken' },
  { slug: 'revolut',      name: 'Revolut' },
  { slug: 'wise',         name: 'Wise' },
  // Enterprise & Consumer
  { slug: 'airbnb',       name: 'Airbnb' },
  { slug: 'apple',        name: 'Apple' },
  { slug: 'ibm',          name: 'IBM' },
  { slug: 'nvidia',       name: 'NVIDIA' },
  { slug: 'spacex',       name: 'SpaceX' },
  { slug: 'spotify',      name: 'Spotify' },
  { slug: 'uber',         name: 'Uber' },
  // Car Brands
  { slug: 'bmw',          name: 'BMW' },
  { slug: 'ferrari',      name: 'Ferrari' },
  { slug: 'lamborghini',  name: 'Lamborghini' },
  { slug: 'renault',      name: 'Renault' },
  { slug: 'tesla',        name: 'Tesla' },
];

// ─── Token injection ───────────────────────────────────────────────────────────

/**
 * Replaces the placeholder comment in tokens.css with a generated token block.
 * The block is a scaffold — fill in the actual values from DESIGN.md §2/§3/§6.
 */
function injectTokensPlaceholder(prefix) {
  const p = prefix.replace(/^--/, '').replace(/-$/, ''); // e.g. "myapp"
  const block = `/* ==========================================================================
   Design System Tokens (${prefix}* — from DESIGN.md §2 / §3 / §6)
   Source of truth: DESIGN.md — do not hardcode values in components.
   Generated by setup:design. Fill in values from your DESIGN.md.
   ========================================================================== */

:root {
  /* ---------------------------------------------------------------------------
     ${p} — Backgrounds & Surfaces (DESIGN.md §2)
     --------------------------------------------------------------------------- */
  ${prefix}color-bg:    oklch(/* ... */);  /* Primary background */
  ${prefix}surface-1:   oklch(/* ... */);  /* Elevated surface, cards */
  ${prefix}surface-2:   oklch(/* ... */);  /* Badges, elevated containers */

  /* ---------------------------------------------------------------------------
     ${p} — Text (DESIGN.md §2)
     --------------------------------------------------------------------------- */
  ${prefix}color-text:           oklch(/* ... */);  /* Primary text */
  ${prefix}color-text-secondary: oklch(/* ... */);  /* Secondary text */
  ${prefix}color-text-muted:     oklch(/* ... */);  /* Muted / disabled */

  /* ---------------------------------------------------------------------------
     ${p} — Accent (DESIGN.md §2)
     --------------------------------------------------------------------------- */
  ${prefix}accent:         oklch(/* ... */);  /* Primary interactive accent */
  ${prefix}accent-success: oklch(/* ... */);  /* Success */
  ${prefix}accent-warning: oklch(/* ... */);  /* Warning */
  ${prefix}accent-error:   oklch(/* ... */);  /* Error / danger */

  /* ---------------------------------------------------------------------------
     ${p} — Borders (DESIGN.md §2)
     --------------------------------------------------------------------------- */
  ${prefix}border:        oklch(/* ... */);  /* Standard border */
  ${prefix}border-subtle: oklch(/* ... */);  /* Barely-visible containment */

  /* ---------------------------------------------------------------------------
     ${p} — Typography (DESIGN.md §3)
     --------------------------------------------------------------------------- */
  ${prefix}font-sans: /* font stack */;
  ${prefix}font-mono: /* monospace stack */;

  ${prefix}text-xs:      12px;
  ${prefix}text-sm:      14px;
  ${prefix}text-base:    16px;
  ${prefix}text-lg:      18px;
  ${prefix}text-xl:      20px;
  ${prefix}text-2xl:     24px;
  ${prefix}text-hero:    clamp(2.5rem, 1rem + 4vw, 4rem);

  /* ---------------------------------------------------------------------------
     ${p} — Spacing (DESIGN.md §5)
     --------------------------------------------------------------------------- */
  ${prefix}space-1:  4px;
  ${prefix}space-2:  8px;
  ${prefix}space-4:  16px;
  ${prefix}space-6:  24px;
  ${prefix}space-8:  32px;

  /* ---------------------------------------------------------------------------
     ${p} — Border Radius (DESIGN.md §5)
     --------------------------------------------------------------------------- */
  ${prefix}radius-sm:   6px;
  ${prefix}radius-md:   8px;
  ${prefix}radius-lg:   12px;
  ${prefix}radius-xl:   16px;
  ${prefix}radius-pill: 86px;

  /* ---------------------------------------------------------------------------
     ${p} — Shadows / Elevation (DESIGN.md §6)
     --------------------------------------------------------------------------- */
  ${prefix}shadow-sm:    /* level 1 — subtle lift */;
  ${prefix}shadow-md:    /* level 2 — cards */;
  ${prefix}shadow-lg:    /* level 3 — floating panels */;
}`;

  const tokensContent = fs.readFileSync(TOKENS_CSS, 'utf8');
  const updated = tokensContent.replace(
    /\/\* =+\n\s+Design System Tokens — generated[\s\S]*?TODO:.*\*\//,
    block,
  );
  writeFile(TOKENS_CSS, updated);
}

/**
 * Replaces `[prefix]` placeholders in DESIGN.md with the chosen prefix.
 */
function applyPrefixToDesignMd(prefix) {
  const content = fs.readFileSync(DESIGN_MD, 'utf8');
  const updated = content.replace(/\[prefix\]/g, prefix.replace(/^--/, '').replace(/-$/, ''));
  writeFile(DESIGN_MD, updated);
}

// ─── Main ──────────────────────────────────────────────────────────────────────

async function main() {
  await readAllStdin(); // Pre-read stdin for non-interactive (pipe/heredoc) mode
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  console.log('\n╔═══════════════════════════════════════════╗');
  console.log('║  Design System Setup — UI Prototype       ║');
  console.log('╚═══════════════════════════════════════════╝\n');

  // ── Step 1: Token prefix ──────────────────────────────────────────────────
  console.log('Step 1/2 — Choose a CSS custom property prefix for your design tokens.');
  console.log('Examples: --myapp-  --ds-  --ui-  (include the leading -- and trailing -)');
  console.log('This prefix will be used in tokens.css and DESIGN.md.\n');

  let prefix = '';
  while (!prefix) {
    const raw = (await ask(rl, 'Token prefix (default: --ds-): ')).trim();
    prefix = raw || '--ds-';
    if (!prefix.startsWith('--') || !prefix.endsWith('-')) {
      console.log('  ✗ Prefix must start with -- and end with -  (e.g. --myapp-)\n');
      prefix = '';
    }
  }
  console.log(`  ✓ Using prefix: ${prefix}\n`);

  // ── Step 2: Design system ─────────────────────────────────────────────────
  console.log('Step 2/2 — Choose a pre-built design system, or skip to fill DESIGN.md manually.');
  console.log('Source: https://github.com/VoltAgent/awesome-design-md\n');

  DESIGN_SYSTEMS.forEach((ds, i) => {
    const num = String(i + 1).padStart(2, ' ');
    console.log(`  ${num}. ${ds.name} (${ds.slug})`);
  });
  console.log(`\n   0. Skip — I'll fill DESIGN.md manually\n`);

  let chosenSystem = null;
  while (chosenSystem === null) {
    const raw = (await ask(rl, `Choose [0-${DESIGN_SYSTEMS.length}]: `)).trim();
    const n = parseInt(raw, 10);
    if (raw === '0' || raw === '') {
      chosenSystem = 'skip';
    } else if (!isNaN(n) && n >= 1 && n <= DESIGN_SYSTEMS.length) {
      chosenSystem = DESIGN_SYSTEMS[n - 1];
    } else {
      console.log(`  ✗ Enter a number between 0 and ${DESIGN_SYSTEMS.length}\n`);
    }
  }

  rl.close();

  // ── Download & install ────────────────────────────────────────────────────
  if (chosenSystem === 'skip') {
    console.log('\n  Skipping design system download.');
    console.log('  → Fill in DESIGN.md manually following the Stitch standard.');
  } else {
    const { slug, name } = chosenSystem;
    console.log(`\n  Downloading ${name} design system…`);

    const files = [
      { url: `${REPO_BASE}/${slug}/DESIGN.md`,         dest: DESIGN_MD },
      { url: `${REPO_BASE}/${slug}/preview.html`,      dest: path.join(ROOT, 'design-preview.html') },
      { url: `${REPO_BASE}/${slug}/preview-dark.html`, dest: path.join(ROOT, 'design-preview-dark.html') },
    ];

    let downloadedDesignMd = false;
    for (const { url, dest } of files) {
      try {
        const content = await fetchText(url);
        writeFile(dest, content);
        const relPath = path.relative(ROOT, dest);
        console.log(`  ✓ ${relPath}`);
        if (dest === DESIGN_MD) downloadedDesignMd = true;
      } catch (err) {
        const relPath = path.relative(ROOT, dest);
        // Preview files are optional — some systems may not have both
        if (dest !== DESIGN_MD) {
          console.log(`  ⚠ ${relPath} not found (optional — skipping)`);
        } else {
          console.error(`  ✗ Failed to download ${relPath}: ${err.message}`);
          process.exit(1);
        }
      }
    }

    if (downloadedDesignMd) {
      applyPrefixToDesignMd(prefix);
      console.log(`  ✓ Applied prefix ${prefix} to DESIGN.md §9 references`);
    }
  }

  // ── Inject token scaffold into tokens.css ────────────────────────────────
  try {
    injectTokensPlaceholder(prefix);
    console.log(`  ✓ app/styles/tokens.css — token scaffold injected with prefix ${prefix}`);
  } catch (err) {
    console.warn(`  ⚠ Could not update tokens.css automatically: ${err.message}`);
    console.warn('    Add your design tokens manually to app/styles/tokens.css.');
  }

  // ── Done ──────────────────────────────────────────────────────────────────
  console.log('\n╔═══════════════════════════════════════════════════════════════╗');
  console.log('║  Setup complete!                                              ║');
  console.log('╠═══════════════════════════════════════════════════════════════╣');
  console.log('║  Next steps:                                                  ║');
  if (chosenSystem === 'skip') {
    console.log('║  1. Fill in DESIGN.md (9 Stitch sections)                     ║');
  } else {
    console.log("║  1. Review DESIGN.md — it's pre-filled from the chosen system  ║");
    console.log(`║     Open design-preview.html to see the styles in action        ║`);
  }
  console.log(`║  2. Fill in token values in app/styles/tokens.css             ║`);
  console.log('║     (scaffold with your prefix is already in place)          ║');
  console.log('║  3. Run: npm run validate                                     ║');
  console.log('║  4. Read INSTRUCTIONS.md for the full dev workflow            ║');
  console.log('╚═══════════════════════════════════════════════════════════════╝\n');
}

main().catch((err) => {
  console.error('\n✗ Setup failed:', err.message);
  process.exit(1);
});
