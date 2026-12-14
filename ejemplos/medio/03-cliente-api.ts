// Nivel medio · 03 · Cliente para APIs tipo chat (patrón proveedor)
// Qué enseña: hablar con un endpoint compatible con OpenAI usando solo fetch,
// y aislar el proveedor tras una interfaz propia.
// Por qué importa: cambiar de proveedor (o autoalojar un modelo abierto) no
// debería obligar a reescribir tu lógica de negocio.
//
// SIN CLAVE TAMBIÉN FUNCIONA: si no defines OPENAI_API_KEY, el ejemplo entra
// en "modo simulado" y muestra exactamente qué petición se enviaría.
// Ejecutar:  node ejemplos/medio/03-cliente-api.ts
// Con clave: $env:OPENAI_API_KEY="sk-..."  (PowerShell) y vuelve a ejecutar.

interface Mensaje { rol: "system" | "user" | "assistant"; contenido: string }

interface OpcionesChat {
  modelo?: string;
  temperatura?: number; // 0 = determinista · >1 = más creativo (rango habitual 0–2)
}

/** Interfaz propia: tu código depende de esto, no del proveedor concreto. */
interface ProveedorLLM {
  completar(mensajes: Mensaje[], opciones?: OpcionesChat): Promise<string>;
}

/**
 * Proveedor compatible con la API de OpenAI (también lo aceptan muchos
 * proveedores y servidores locales de modelos abiertos, cambiando la URL).
 * La API es pública y estable; aquí solo se usa el subconjunto chat/completions.
 */
function crearProveedorOpenAI(apiKey: string, baseUrl = "https://api.openai.com/v1"): ProveedorLLM {
  return {
    async completar(mensajes, opciones = {}) {
      const respuesta = await fetch(`${baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: opciones.modelo ?? "gpt-4o-mini",
          messages: mensajes.map((m) => ({ role: m.rol, content: m.contenido })),
          temperature: opciones.temperatura ?? 0.2,
        }),
      });
      if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}: ${await respuesta.text()}`);
      const datos = (await respuesta.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      return datos.choices?.[0]?.message?.content ?? "(sin respuesta)";
    },
  };
}

/** Modo simulado: imprime la petición exacta y devuelve una respuesta ficticia. */
function crearProveedorSimulado(): ProveedorLLM {
  return {
    async completar(mensajes, opciones = {}) {
      console.log("— PETICIÓN QUE SE ENVIARÍA (modo simulado) —");
      console.log(JSON.stringify({
        endpoint: "POST https://api.openai.com/v1/chat/completions",
        model: opciones.modelo ?? "gpt-4o-mini",
        temperature: opciones.temperatura ?? 0.2,
        messages: mensajes,
      }, null, 2));
      return "[Respuesta simulada: define OPENAI_API_KEY para llamar al modelo real]";
    },
  };
}

const apiKey = process.env.OPENAI_API_KEY;
const proveedor: ProveedorLLM = apiKey
  ? crearProveedorOpenAI(apiKey)
  : crearProveedorSimulado();

const mensajes: Mensaje[] = [
  { rol: "system", contenido: "Eres un asistente conciso. Responde en español." },
  { rol: "user", contenido: "Explica en una línea qué es un embedding." },
];

const respuesta = await proveedor.completar(mensajes, { temperatura: 0.2 });
console.log(`\nRespuesta del modelo:\n${respuesta}`);

console.log(`
Lección:
  · Tu lógica usa ProveedorLLM; el proveedor concreto es intercambiable.
  · temperature baja (0–0.3) para tareas factuales; más alta para ideación.
  · NUNCA subas tu clave al repo: variable de entorno o secret de CI.
  · Modelos abiertos autoalojados suelen exponer la misma API compatible.`);
