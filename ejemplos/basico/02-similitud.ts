// Ejercicios básicos · 02 · Embeddings y similitud coseno
// Qué enseña: qué es un embedding (vector de significado) y cómo se compara.
// Por qué importa: toda la búsqueda semántica y el RAG descansan aquí.
// Ejecutar:  node ejemplos/basico/02-similitud.ts   (sin dependencias)
//
// Los vectores de abajo son INVENTADOS con fines didácticos (4 dimensiones
// legibles). En real, un modelo de embeddings produce vectores de cientos o
// miles de dimensiones; el mecanismo (coseno) es el mismo.

type Vector = readonly number[];

const VECTORES: Record<string, Vector> = {
  gato:    [0.90, 0.10, 0.20, 0.05],
  felino:  [0.85, 0.12, 0.18, 0.06],
  gatito:  [0.88, 0.15, 0.22, 0.04],
  perro:   [0.60, 0.55, 0.10, 0.30],
  coche:   [0.05, 0.10, 0.90, 0.40],
  avión:   [0.10, 0.05, 0.85, 0.55],
  "manzana (fruta)": [0.20, 0.70, 0.10, 0.60],
};

/** Similitud coseno: 1 = idéntica dirección · 0 = ortogonal · −1 = opuesta. */
function coseno(a: Vector, b: Vector): number {
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  return dot / (Math.sqrt(na) * Math.sqrt(nb));
}

const consulta = VECTORES["gato"];
console.log('Similitud con "gato" (vectores didácticos):\n');
Object.entries(VECTORES)
  .map(([palabra, v]) => ({ palabra, s: coseno(consulta, v) }))
  .sort((x, y) => y.s - x.s)
  .forEach(({ palabra, s }) => {
    const barra = "█".repeat(Math.round(s * 30));
    console.log(`  ${palabra.padEnd(18)} ${s.toFixed(3)}  ${barra}`);
  });

console.log(`
Lección:
  · "gato"/"felino"/"gatito" quedan cerca; "coche" queda lejos.
  · Así «busca por significado» sin necesitar la palabra exacta.
  · En producción generas estos vectores con un modelo de embeddings
    (p. ej. APIs de OpenAI/Google o modelos abiertos) y buscas el k-NN.
  · Para miles de vectores no comparas todo a todo: usas un índice ANN
    (HNSW/IVF) — ver docs/01-fundamentos/03-embeddings-y-busqueda-vectorial.md`);
