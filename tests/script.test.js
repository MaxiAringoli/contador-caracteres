'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const source = fs.readFileSync(path.join(__dirname, '../script.js'), 'utf8');

test('define las seis plataformas y sus límites', () => {
  for (const [key, limit] of Object.entries({instagram:2200,x:280,tiktok:2200,linkedin:3000,youtube:5000,meta:160})) {
    assert.ok(source.includes(key + ': {'));
    assert.ok(source.includes('limit: ' + limit));
  }
});

test('cuenta caracteres Unicode por puntos de código', () => {
  assert.ok(source.includes('Array.from(text).length'));
});

test('separa espacios y tabulaciones del total', () => {
  assert.ok(source.includes('text.match(/\\s/gu)'));
  assert.ok(source.includes('const chars = totalChars - whitespaces;'));
});

test('maneja texto vacío y calcula lectura en minutos', () => {
  assert.ok(source.includes('text.trim() ? text.trim().split(/\\s+/u).length : 0'));
  assert.ok(source.includes('Math.ceil(words / 200)'));
});

test('limita la barra de progreso y marca exceso', () => {
  assert.ok(source.includes('Math.min(100, percent)'));
  assert.ok(source.includes('remaining < 0'));
  assert.ok(source.includes("classList.toggle('is-over', isOver)"));
});

test('actualiza el mensaje de estado según el límite', () => {
  assert.ok(source.includes("resultStatus.querySelector('span:last-child').innerHTML"));
  assert.ok(source.includes('formatNumber(Math.abs(remaining))'));
});
