// Nivel avanzado · 01 · Agente con herramientas (sin LLM real)
// Qué enseña: el bucle percibir → decidir → actuar de un agente.
// Por qué importa: es el corazón de los agentes modernos; el “cerebro” puede
// ser un LLM con function calling o, como aquí, una política simple.
//
// Ejecutar:  node ejemplos/avanzado/01-agente-herramientas.ts
//
// Las herramientas son funciones TypeScript normales: en producción serían
// APIs REST, consultas SQL o servidores MCP. El bucle no varía.

type ResultadoTool = { ok: boolean; texto: string; datos?: unknown };

interface Herramienta {
  nombre: string;
  descripcion: string;
  ejecutar(args: Record<string, unknown>): ResultadoTool;
}

const herramientas: Herramienta[] = [
  {
    nombre: "buscar_vuelos",
    descripcion: "Busca vuelos entre dos ciudades en una fecha",
    ejecutar({ origen, destino, fecha }) {
      const vuelos = [
        { id: "IB3401", ruta: `${origen}→${destino}`, fecha, precio: 89, duracion: "2h 10m" },
        { id: "VY2108", ruta: `${origen}→${destino}`, fecha, precio: 74, duracion: "2h 25m" },
        { id: "UX9020", ruta: `${origen}→${destino}`, fecha, precio: 132, duracion: "1h 55m" },
      ];
      return { ok: true, texto: `${vuelos.length} vuelos encontrados`, datos: vuelos };
    },
  },
  {
    nombre: "consultar_clima",
    descripcion: "Clima previsto para una ciudad y fecha",
    ejecutar({ ciudad, fecha }) {
      return { ok: true, texto: `El ${fecha} en ${ciudad}: 21 °C, despejado`, datos: { temp: 21, condicion: "despejado" } };
    },
  },
  {
    nombre: "buscar_hoteles",
    descripcion: "Hoteles disponibles en una ciudad",
    ejecutar({ ciudad }) {
      return { ok: true, texto: `3 hoteles en ${ciudad}`, datos: [{ nombre: "Hotel Centro", precioNoche: 95 }] };
    },
  },
];

/** “Cerebro” didáctico: reglas simples en vez de un LLM. Sustituible por function calling. */
function decidir(objetivo: string, historial: string[]): { herramienta: string; args: Record<string, unknown> } | null {
  const vueloHecho = historial.some((h) => h.startsWith("buscar_vuelos"));
  const climaHecho = historial.some((h) => h.startsWith("consultar_clima"));
  if (!vueloHecho) return { herramienta: "buscar_vuelos", args: { origen: "MAD", destino: "BCN", fecha: "2026-07-10" } };
  const hotelHecho = historial.some((h) => h.startsWith("buscar_hoteles"));
  if (!climaHecho) return { herramienta: "consultar_clima", args: { ciudad: "Barcelona", fecha: "2026-07-10" } };
  if (/hotel/i.test(objetivo) && !hotelHecho) return { herramienta: "buscar_hoteles", args: { ciudad: "Barcelona" } };
  return null;
}

function ejecutarAgente(objetivo: string, maxPasos = 8): string {
  const historial: string[] = [];
  console.log(`🎯 Objetivo: ${objetivo}\n`);

  for (let paso = 1; paso <= maxPasos; paso++) {
    const decision = decidir(objetivo, historial);
    if (!decision) {
      console.log("✅ Objetivo cumplido:");
      return historial.join("\n");
    }
    const tool = herramientas.find((h) => h.nombre === decision.herramienta);
    if (!tool) throw new Error(`Herramienta inexistente: ${decision.herramienta}`);

    console.log(`Paso ${paso}: 🤔 decido usar ${tool.nombre}(${JSON.stringify(decision.args)})`);
    const r = tool.ejecutar(decision.args);
    const resumen = `${tool.nombre} → ${r.texto}${r.datos ? ` · ${JSON.stringify(r.datos)}` : ""}`;
    console.log(`        👀 observo: ${r.ok ? "OK" : "ERROR"} — ${r.texto}`);
    historial.push(resumen);
  }
  console.log("⚠️ Máximo de pasos alcanzado (corta el bucle siempre)");
  return historial.join("\n");
}

ejecutarAgente("Planifica un viaje MAD→BCN el 2026-07-10: busca vuelos, mira el clima y un hotel céntrico.");

console.log(`
Lección:
  · Todo agente = LLM (o política) + tools + bucle con límite de pasos.
  · Con function calling real, el modelo propone la tool y los argumentos;
    tu servidor valida SIEMPRE tipos y permisos antes de ejecutar.
  · MCP estandariza cómo se publican estas tools (ver 02-mcp-conceptual.ts)
    y A2A cómo se hablan agentes entre sí (ver 03-a2a-agentes.ts).`);
