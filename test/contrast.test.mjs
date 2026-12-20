// SPDX-License-Identifier: Apache-2.0

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { allPass, evaluate, luminance, ratio } from '../scripts/contrast.mjs';

const near = (a, b, eps = 0.01) => assert.ok(Math.abs(a - b) <= eps, `${a} is not within ${eps} of ${b}`);

test('luminance of the WCAG reference colours', () => {
  assert.equal(luminance('#000000'), 0);
  assert.equal(luminance('#FFFFFF'), 1);
  near(luminance('#808080'), 0.2159, 0.0005);
  near(luminance('#FF0000'), 0.2126, 0.0001);
});

test('ratio: black on white is 21:1, either order, and identical colours are 1:1', () => {
  near(ratio('#000000', '#FFFFFF'), 21, 0.0001);
  near(ratio('#FFFFFF', '#000000'), 21, 0.0001);
  near(ratio('#777777', '#777777'), 1, 0.0001);
});

test('ratio: known reference pairs', () => {
  near(ratio('#767676', '#FFFFFF'), 4.54, 0.01); // the classic smallest AA grey on white
  near(ratio('#0000FF', '#FFFFFF'), 8.59, 0.01);
});

const token = (v) => ({ $value: v, $type: 'color' });
const tokens = {
  'color.primitive.paper': token('#EDEEF1'),
  'color.primitive.sky': token('#67A5D9'),
  'color.primitive.ink': token('#16181D'),
  'color.primitive.navy': token('#1F3C70'),
  'color.theme.light.bg': token('#EDEEF1'),
  'color.theme.light.card': token('#FBFBFC'),
  'color.theme.light.fg': token('#16181D'),
  'color.theme.light.accent-fill': token('#1F3C70'),
  'color.theme.light.on-accent': token('#FBFBFC'),
  'color.theme.light.highlight-fill': token('#67A5D9'),
  'color.theme.dark.bg': token('#16181D'),
  'color.theme.dark.card': token('#23262D'),
  'color.theme.dark.fg': token('#EDEEF1'),
  'color.theme.dark.accent-fill': token('#8FB1EA'),
  'color.theme.dark.on-accent': token('#16181D'),
  'color.theme.dark.highlight-fill': token('#B5DEF7'),
};

test('a passing text pair passes in both themes', () => {
  const r = evaluate(tokens, { pairs: [{ fg: 'fg', bg: 'bg', kind: 'text' }] });
  assert.ok(allPass(r));
});

test('highlight rule: a text or boundary pair with sky (highlight-fill) on paper fails', () => {
  for (const kind of ['text', 'boundary', 'large-text']) {
    const r = evaluate(tokens, { pairs: [{ fg: 'highlight-fill', bg: 'bg', kind }] });
    const light = r.rows.find((row) => row.theme === 'light');
    assert.equal(light.pass, false, kind);
    assert.match(light.reason, /highlight rule/);
    assert.equal(allPass(r), false);
  }
});

test('highlight rule: the dark highlight shade on paper is caught too', () => {
  const r = evaluate(tokens, { pairs: [{ fg: 'color.theme.dark.highlight-fill', bg: 'bg', kind: 'boundary' }] });
  const light = r.rows.find((row) => row.theme === 'light');
  assert.equal(light.pass, false);
  assert.match(light.reason, /highlight rule/);
});

test('highlight rule: a decoration pair with sky on paper is listed, not failed', () => {
  const r = evaluate(tokens, { pairs: [{ fg: 'highlight-fill', bg: 'bg', kind: 'decoration' }] });
  assert.equal(r.rows[0].pass, null);
  assert.ok(allPass(r));
});

test('navy accent: a text and boundary colour on paper, not caught by the highlight rule', () => {
  for (const kind of ['text', 'boundary']) {
    const r = evaluate(tokens, { pairs: [{ fg: 'accent-fill', bg: 'bg', kind }, { fg: 'accent-fill', bg: 'card', kind }] });
    assert.ok(allPass(r), kind);
    assert.ok(r.rows.every((row) => row.reason === ''));
  }
  near(ratio('#1F3C70', '#EDEEF1'), 9.34);
  near(ratio('#8FB1EA', '#16181D'), 8.16);
});

test('on-accent passes 4.5:1 on the navy fill in both themes', () => {
  const r = evaluate(tokens, { pairs: [{ fg: 'on-accent', bg: 'accent-fill', kind: 'text' }] });
  assert.ok(allPass(r));
  assert.deepEqual(r.rows.map((row) => row.fg), ['#FBFBFC', '#16181D']);
});

test('a text pair below 4.5:1 fails on the ratio alone', () => {
  const low = { ...tokens, 'color.theme.dark.fg': token('#5A5F6B') };
  const r = evaluate(low, { pairs: [{ fg: 'fg', bg: 'bg', kind: 'text' }] });
  assert.equal(r.rows.find((row) => row.theme === 'dark').pass, false);
});

test('published ratios must match within 0.1', () => {
  const ok = evaluate(tokens, { pairs: [], published: [{ fg: 'color.primitive.ink', bg: 'color.primitive.paper', ratio: 15.3 }] });
  assert.ok(allPass(ok));
  const bad = evaluate(tokens, { pairs: [], published: [{ fg: 'color.primitive.ink', bg: 'color.primitive.paper', ratio: 14 }] });
  assert.equal(allPass(bad), false);
});
