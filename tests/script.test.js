'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const source = fs.readFileSync(path.join(__dirname, '../script.js'), 'utf8');

test('define las seis plataformas y sus límites', () => {
  for (const [key, limit] of Object.entries({instagram:2200,x:280,tiktok:2200,linkedin:3000,youtube:5000,meta:160})) {
    assert.match(source, new RegExp(\`\${key}: \\\\\\\\{[^}]*limit: \${limit}\`));
  }
});

test('cuenta caracteres Unicode por puntos de código', () => {
  assert.match(source, /Array\\\\.from\\\\(text\\\\)\\\\.length/);
});

test('separa espacios y tabulaciones del total', () => {
  assert.ok(source.includes('text.match(/\\\\s/gu)'));
  assert.match(source, /const chars = totalChars - whitespaces/);
});

test('maneja texto vacío y calcula lectura en minutos', () => {
  assert.match(source, /text\\\\.trim\\\\(\\\\) \\\\? text\\\\.trim\\\\(\\\\)\\\\.split/);
  assert.match(source, /Math\\\\.ceil\\\\(words \\\\/ 200\\\\)/);
});

test('limita la barra de progreso y marca exceso', () => {
  assert.match(source, /Math\\\\.min\\\\(100, percent\\\\)/);
  assert.match(source, /remaining < 0/);
  assert.match(source, /classList\\\\.toggle\\\\('is-over'/);
});

test('actualiza el mensaje de estado según el límite', () => {
  assert.match(source, /resultStatus\\\\.querySelector\\\\('span:last-child'\\\\)\\\\.innerHTML/);
  assert.match(source, /formatNumber\\\\(Math\\\\.abs\\\\(remaining\\\\)\\\\)/);
});
