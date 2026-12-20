// SPDX-License-Identifier: Apache-2.0

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { allPass, evaluate } from '../scripts/contrast.mjs';
import { loadSources, validate } from '../scripts/validate-tokens.mjs';

const tokens = JSON.parse(readFileSync('dist/json/tokens.json', 'utf8'));
const pairs = JSON.parse(readFileSync('tokens/contrast-pairs.json', 'utf8'));
const value = (path) => tokens[path].$value.toUpperCase();

test('the token sources validate', () => {
  assert.deepEqual(validate(loadSources()).errors, []);
});

test('navy is the main accent in both themes (issue #41)', () => {
  for (const role of ['accent-fill', 'accent-text', 'focus']) {
    assert.equal(value(`color.theme.light.${role}`), '#1F3C70', `light ${role}`);
    assert.equal(value(`color.theme.dark.${role}`), '#8FB1EA', `dark ${role}`);
  }
  assert.equal(value('color.theme.light.on-accent'), '#FBFBFC');
  assert.equal(value('color.theme.dark.on-accent'), '#16181D');
});

test('amber is the highlight in both themes', () => {
  for (const theme of ['light', 'dark']) {
    assert.equal(value(`color.theme.${theme}.highlight-fill`), '#D9831A', theme);
    assert.equal(value(`color.theme.${theme}.on-highlight`), '#16181D', theme);
  }
  assert.equal(value('color.theme.light.highlight-soft'), '#EBE1D7');
  assert.equal(value('color.theme.dark.highlight-soft'), '#392B1C');
});

test('the declared pairs pass: every text pair 4.5:1, every boundary pair 3:1', () => {
  const r = evaluate(tokens, pairs);
  assert.ok(allPass(r));
  for (const row of r.rows) {
    if (row.kind === 'text') assert.ok(row.ratio >= 4.5, `${row.pair} ${row.theme}`);
    if (row.kind === 'boundary') assert.ok(row.ratio >= 3, `${row.pair} ${row.theme}`);
  }
  const declared = new Set(r.rows.map((row) => row.pair));
  for (const p of ['on-accent/accent-fill', 'on-highlight/highlight-fill', 'fg/highlight-soft', 'muted/highlight-soft', 'focus/bg', 'focus/card']) {
    assert.ok(declared.has(p), `${p} is declared`);
  }
});
