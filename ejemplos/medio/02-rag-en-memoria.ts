// Nivel medio · 02 · RAG en memoria (sin API externa)
// Qué enseña: el pipeline completo indexar → recuperar → prompt con contexto.
// Por qué importa: es LA arquitectura de producto con IA más común; aquí la
// ves entera, sin claves ni servicios de pago.
// Ejecutar:  node ejemplos/medio/02-rag-en-memoria.ts   (sin dependencias)
//
// SUSTITUCIÓN DIDÁCTICA: en vez de un modelo de embeddings real usamos
// "pseudo-embeddings" (bolsa de palabras con sinónimos). El flujo —vectorizar,
// buscar vecinos, montar el prompt— es idéntico al de producción; solo cambia
// la función que produce el vector. Ver 03-cliente-api.ts para el paso real.

interface Fragmento { id: number; texto: string; vector: number[]; vocab: string[] }

const STOP = new Set(["el", "la", "los", "las", "un", "una", "de", "en", "y", "o", "a", "qué", "cómo", "es", "se", "su", "al"]);
const VOCAB = ["dormir", "sueño", "descansar", "desplegar", "publicar", "web", "github", "sopa", "receta", "cocinar", "embedding", "vector", "rag", "documentos", "contexto", "agente", "herramientas", "modelo", "datos", "protocolo"];

function tokenizar(texto: string): string[] {
  return texto.toLowerCase().split(/[^a-záéíóúñ]+/i).filter((w) => w.length > 2 && !STOP.has(w));
}

/** Pseudo-embedding: vector de frecuencias sobre un vocabulario fijo. */
function pseudoEmbedding(texto: string): number[] {
  const tokens = tokenizar(texto);
  return VOCAB.map((v) => tokens.filter((t) => t === v).length);
}

function coseno(a: number[], b: number[]): number {
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) { dot += a[i] * b[i]; na += a[i] ** 2; nb += b[i] ** 2; }
  return dot / (Math.sqrt(na) * Math.sqrt(nb) || 1);
}

const DOCUMENTOS = [
  "Para dormir mejor: mantén un horario fijo, evita las pantallas una hora antes de acostarte y deja la habitación fresca y oscura.",
  "Publicar una web en GitHub Pages: sube el repositorio a GitHub, activa Pages desde la rama principal y la demo queda disponible en tu dominio *.github.io.",
  "Receta de sopa de verduras: sofríe cebolla y ajo, añade zanahoria, patata y caldo, y hierve a fuego lento durante veinticinco minutos.",
  "RAG combina recuperación de documentos con un modelo de lenguaje: busca los fragmentos más relevantes y el modelo responde utilizando ese contexto.",
  "Un embedding es un vector de números que representa el significado de un texto; los textos parecidos quedan cerca en el espacio vectorial.",
];

const indice: Fragmento[] = DOCUMENTOS.map((texto, i) => ({
  id: i, texto, vector: pseudoEmbedding(texto), vocab: tokenizar(texto),
}));

function recuperar(pregunta: string, k = 2): Fragmento[] {
  const qv = pseudoEmbedding(pregunta);
  return indice
    .map((f) => ({ f, s: coseno(qv, f.vector) }))
    .sort((a, b) => b.s - a.s)
    .slice(0, k)
    .filter((x) => x.s > 0)
    .map((x) => x.f);
}

/** Prompt final que recibiría el LLM (aquí lo imprimimos en vez de enviarlo). */
function montarPrompt(pregunta: string, fragmentos: Fragmento[]): string {
  const contexto = fragmentos.map((f, i) => `[${i + 1}] ${f.texto}`).join("\n");
  return [
    "Eres un asistente que responde SOLO con el contexto dado. Si no está, dilo.",
    "",
    "Contexto:",
    contexto || "(sin fragmentos relevantes)",
    "",
    `Pregunta: ${pregunta}`,
    "Responde citando [1], [2]… según corresponda.",
  ].join("\n");
}

const PREGUNTAS = [
  "¿Cómo puedo dormir mejor?",
  "Quiero publicar mi web en GitHub, ¿qué hago?",
  "¿Cómo se hace una sopa de verduras?",
  "¿Qué es eso del RAG con documentos?",
];

for (const pregunta of PREGUNTAS) {
  const fragmentos = recuperar(pregunta);
  console.log(`\n### Pregunta: ${pregunta}`);
  console.log(`Fragmentos recuperados: ${fragmentos.map((f) => `#${f.id + 1}`).join(", ") || "(ninguno)"}`);
  console.log("--- prompt que iría al LLM ---");
  console.log(montarPrompt(pregunta, fragmentos));
}

console.log(`
Para dar el paso a producción:
  1) Sustituye pseudoEmbedding() por un modelo de embeddings real.
  2) Guarda el índice en una base vectorial (o en memoria si es pequeño).
  3) Envía el prompt a un LLM real: ver 03-cliente-api.ts.
  4) Evalúa con preguntas reales antes de confiar en el sistema.`);
