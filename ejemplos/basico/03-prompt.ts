// Ejercicios básicos · 03 · Anatomía de un prompt
// Qué enseña: la estructura Rol + Contexto + Tarea + Restricciones + Formato.
// Por qué importa: es el 80% del control sin tocar el modelo.
// Ejecutar:  node ejemplos/basico/03-prompt.ts   (sin dependencias)
//
// Este ejemplo NO llama a ningún LLM (sin claves). Construye prompts y los
// valida con una heurística, igual que el laboratorio web de la demo.

interface PromptPartes {
  rol?: string;
  contexto?: string;
  tarea: string;
  restricciones?: string[];
  formato?: string;
  ejemplo?: string;
}

function construirPrompt(p: PromptPartes): string {
  const lineas: string[] = [];
  if (p.rol) lineas.push(`Rol: ${p.rol}`);
  if (p.contexto) lineas.push(`Contexto:\n${p.contexto}`);
  lineas.push(`Tarea: ${p.tarea}`);
  if (p.restricciones?.length) lineas.push(`Restricciones:\n${p.restricciones.map((r) => `- ${r}`).join("\n")}`);
  if (p.formato) lineas.push(`Formato de salida: ${p.formato}`);
  if (p.ejemplo) lineas.push(`Ejemplo:\n${p.ejemplo}`);
  return lineas.join("\n\n");
}

/** Heurística didáctica: puntúa la estructura del prompt (0–10). */
function evaluarPrompt(texto: string): { puntos: number; pistas: string[] } {
  const pistas: string[] = [];
  let puntos = 0;
  const checks: Array<[RegExp, string, string]> = [
    [/(rol|actúa como|eres)/i, "+2 rol asignado", "Falta el rol («Actúa como…»)"],
    [/(contexto|texto:|documento)/i, "+2 contexto aportado", "Falta contexto: pega el material de trabajo"],
    [/(máximo|mínimo|exactamente|evita|sin )/i, "+2 restricciones claras", "Faltan restricciones (límite de palabras, tono…)"],
    [/(formato|viñetas|tabla|json|párrafos)/i, "+2 formato definido", "Falta el formato de salida esperado"],
    [/ejemplo:/i, "+2 ejemplo (few-shot)", "Sin ejemplo: el formato puede desviarse"],
  ];
  for (const [re, ok, ko] of checks) {
    if (re.test(texto)) { puntos += 2; pistas.push(`✅ ${ok}`); }
    else pistas.push(`⬜ ${ko}`);
  }
  return { puntos, pistas };
}

const vago = "resume esto";
const bueno = construirPrompt({
  rol: "Eres un redactor técnico preciso.",
  contexto: "«La fotosíntesis convierte luz, agua y CO₂ en glucosa y oxígeno en las hojas de las plantas…» (artículo completo aquí)",
  tarea: "Resume el texto para un estudiante de secundaria.",
  restricciones: ["Máximo 40 palabras", "Sin tecnicismos innecesarios", "No añadas información que no esté en el texto"],
  formato: "Exactamente 3 viñetas, una idea por viñeta.",
  ejemplo: "- Las plantas usan la luz del sol\n- Convierten agua y CO₂ en azúcar\n- Liberan oxígeno",
});

for (const [nombre, prompt] of [["VAGO", vago], ["ESTRUCTURADO", bueno]] as const) {
  const { puntos, pistas } = evaluarPrompt(prompt);
  console.log(`\n=== PROMPT ${nombre} (${puntos}/10) ===\n${prompt}\n`);
  console.log(pistas.join("\n"));
}

console.log(`
Lección:
  · Mismo modelo, resultado muy distinto: la estructura manda.
  · Few-shot (1–3 ejemplos) estabiliza formatos complicados (JSON, tablas).
  · Itera con casos reales guardados: eso es tu "set de evaluación".`);
