import test from 'node:test';
import assert from 'node:assert/strict';
import { calcularNota } from '../src/nota.js';

test('48 acertos em 60 questões dá 80%', () => {
  assert.equal(calcularNota(48, 60), 80);
});

test('não aceita mais acertos do que questões', () => {
  assert.throws(() => calcularNota(61, 60));
});

test('não aceita prova sem questões', () => {
  assert.throws(() => calcularNota(0, 0));
});
