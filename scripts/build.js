// "Build" simples: gera a pasta dist/, que é o que será publicado.
import { cpSync, rmSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
cpSync('src', 'dist', { recursive: true });
console.log('Build concluído: dist/');
