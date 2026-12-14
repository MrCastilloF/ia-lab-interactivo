// Nivel medio · 01 · Chunking (troceo de documentos para RAG)
// Qué enseña: partir un documento largo en fragmentos recuperables con solape.
// Por qué importa: el chunking decide la calidad del RAG más que el modelo.
// Ejecutar:  node ejemplos/medio/01-chunking.ts   (sin dependencias)

const DOCUMENTO = `# Guía rápida de RAG

RAG significa Retrieval-Augmented Generation: recuperación aumentada por generación. La idea es sencilla: en lugar de pedirle al modelo que recuerde algo, le das los fragmentos relevantes de tus propios documentos y él responde usando ese contexto.

El primer paso es el chunking: dividir los documentos en fragmentos pequeños. Si los fragmentos son demasiado grandes, recuperas ruido; si son demasiado pequeños, pierdes contexto. Un punto de partida habitual son fragmentos de trescientas a ochocientas palabras con un solape del diez al veinte por ciento entre fragmentos consecutivos.

El segundo paso es indexar: cada fragmento se convierte en un vector (embedding) y se guarda en un índice vectorial. El tercer paso, en tiempo de consulta, es recuperar los fragmentos más parecidos a la pregunta y ensamblarlos en el prompt final.

Un error frecuente es saltarse la evaluación: sin un conjunto de preguntas reales con respuestas esperadas no sabes si tu RAG funciona. Guarda casos de prueba desde el primer día y mídelos en cada cambio de chunking, de prompt o de modelo.`;

/**
 * Chunking por palabras con solape. En producción se trocea por tokens del
 * modelo de embeddings real y respetando estructura (encabezados, código…),
 * pero el principio —tamaño objetivo + solape— es exactamente este.
 */
function chunking(texto: string, tamanoTokens = 60, solape = 12): string[] {
  const palabras = texto.split(/\s+/).filter(Boolean);
  const chunks: string[] = [];
  for (let i = 0; i < palabras.length; i += tamanoTokens - solape) {
    chunks.push(palabras.slice(i, i + tamanoTokens).join(" "));
    if (i + tamanoTokens >= palabras.length) break;
  }
  return chunks;
}

for (const [nombre, tam, sol] of [
  ["fragmentos grandes (sin solape)", 200, 0],
  ["equilibrado", 60, 12],
  ["fragmentos pequeños", 25, 5],
] as const) {
  const chunks = chunking(DOCUMENTO, tam, sol);
  const chars = chunks.map((c) => c.length);
  console.log(`\n${nombre}: ${chunks.length} fragmentos · chars min/max = ${Math.min(...chars)}/${Math.max(...chars)}`);
  console.log(`  fragmento 1: "${chunks[0].slice(0, 90)}…"`);
}

console.log(`
Lección:
  · Solape (overlap): evita que una idea cortada justo a la mitad se pierda.
  · Guarda metadatos por fragmento (documento, página, sección): los usarás para citar fuentes.
  · Experimenta midiendo: cambia UN parámetro cada vez y re-evalúa.`);
