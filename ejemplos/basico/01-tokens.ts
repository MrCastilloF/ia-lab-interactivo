// Ejercicios básicos · 01 · Tokens
// Qué enseña: cómo se “trocea” el texto y por qué el coste/límite se mide en tokens.
// Por qué importa: sin esto no entiendes contexto, precio ni límites de prompt.
// Ejecutar:  node ejemplos/basico/01-tokens.ts   (sin dependencias)
//
// OJO (verificado): la estimación «≈3–4 caracteres por token en español» es una
// REGLA APROXIMADA didáctica. Cada tokenizador real (BPE, SentencePiece…)
// trocea distinto; para contar exacto usa el tokenizador del proveedor.

const FRASES = [
  "Hola",
  "Hola, ¿cómo estás hoy?",
  "El zorro marrón rápido salta sobre el perro perezoso.",
  "const saludo = () => console.log('hola mundo');",
];

/** Troceado didáctico: palabras y signos como piezas (NO es un BPE real). */
function trocearDidactico(texto: string): string[] {
  return texto.match(/\s*\S+?[\s.,;:!?¡¿"']|\s*\S+/g) ?? [texto];
}

/** Estimación gruesa: ~3,8 caracteres por token en texto español típico. */
function estimarTokens(texto: string): number {
  return Math.max(1, Math.round(texto.length / 3.8));
}

for (const frase of FRASES) {
  const piezas = trocearDidactico(frase);
  console.log(`\n"${frase}"`);
  console.log(`  caracteres : ${frase.length}`);
  console.log(`  piezas     : ${piezas.map((p) => `"${p.replaceAll(" ", "␣")}"`).join(" ")}`);
  console.log(`  tokens ≈   : ${estimarTokens(frase)} (estimación didáctica)`);
}

console.log(`
Lección:
  · El modelo NO procesa caracteres ni palabras: procesa TOKENS.
  · La ventana de contexto y el precio por petición se miden en tokens.
  · El código y los idiomas no latinos suelen consumir más tokens por idea.
  · Trocear bien (chunking) es la base del RAG: ver ejemplos/medio/01-chunking.ts`);
