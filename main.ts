// Entry for make.fun: Quantum One-Liner Sprint.
// One line, at most 280 characters: a funny line spoken by a quantum
// computer or about superposition, entanglement or Schrodinger's cat.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "My quantum computer is both working and broken until I observe the invoice — then it collapses into expensive.");

// One line, 110 characters — superposition as a billing problem: the joke
// turns on observation collapsing the state, exactly like the physics.
// The line is the entry: nothing else is written to /output.
