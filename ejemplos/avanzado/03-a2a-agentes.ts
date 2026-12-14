// Nivel avanzado · 03 · A2A entre agentes (descubrimiento + tarea)
// Qué enseña: el flujo de A2A (Agent2Agent, Google 2025 → Linux Foundation):
// Agent Card → descubrimiento → envío de tarea → ejecución → resultado.
// Por qué importa: es el patrón emergente para que agentes de distintos
// proveedores colaboren sin compartir herramientas ni credenciales.
//
// Ejecutar:  node ejemplos/avanzado/03-a2a-agentes.ts   (simulación local)
//
// OJO (verificado): simulación fiel del flujo, NO el wire protocol real
// (HTTP + JSON-RPC 2.0, tarjeta en /.well-known/agent.json, streaming SSE…).
// La especificación de A2A sigue evolucionando: consulta la vigente antes de
// implementar un cliente/servidor real. No inventes endpoints ni campos.

interface AgentSkill { id: string; nombre: string; descripcion: string }
interface AgentCard {
  nombre: string;
  descripcion: string;
  url: string;
  proveedor?: { organizacion: string };
  habilidades: AgentSkill[];
  capacidades?: { streaming?: boolean; pushNotifications?: boolean };
}

type EstadoTarea = "enviada" | "trabajando" | "completada" | "fallida";
interface Tarea {
  id: string;
  agenteDestino: string;
  mensaje: string;
  estado: EstadoTarea;
  resultado?: string;
}

/** Agente que publica su Agent Card y ejecuta tareas con sus propias tools. */
class AgenteA2A {
  readonly card: AgentCard;
  private ejecutor: (mensaje: string) => string;
  constructor(card: AgentCard, ejecutor: (mensaje: string) => string) {
    this.card = card;
    this.ejecutor = ejecutor;
  }

  /** Así lo leería otro agente desde /.well-known/agent.json */
  publicarTarjeta(): AgentCard { return this.card; }

  recibirTarea(id: string, mensaje: string): Tarea {
    const tarea: Tarea = { id, agenteDestino: this.card.nombre, mensaje, estado: "trabajando" };
    try {
      tarea.resultado = this.ejecutor(mensaje);
      tarea.estado = "completada";
    } catch {
      tarea.estado = "fallida";
    }
    return tarea;
  }
}

// ── Agente B: especialista en viajes (sus herramientas son privadas) ───────
const agenteViajes = new AgenteA2A(
  {
    nombre: "Agente de Viajes",
    descripcion: "Busca vuelos y hoteles; responde en español.",
    url: "https://agente-viajes.ejemplo/a2a",
    proveedor: { organizacion: "ViajesDemo" },
    habilidades: [
      { id: "buscar-vuelos", nombre: "Buscar vuelos", descripcion: "Vuelos entre ciudades y fechas" },
      { id: "buscar-hoteles", nombre: "Buscar hoteles", descripcion: "Hoteles por ciudad y presupuesto" },
    ],
    capacidades: { streaming: true },
  },
  (mensaje) => {
    // En un agente real aquí habría un LLM + tools (ver 01-agente-herramientas.ts)
    const m = mensaje.toLowerCase();
    if (m.includes("vuelo")) return "Vuelos MAD→BCN (2026-07-10): VY2108 74 € · IB3401 89 € · UX9020 132 €.";
    if (m.includes("hotel")) return "Hoteles en Barcelona: Hotel Centro 95 €/noche (8,7/10).";
    return "Puedo buscar vuelos u hoteles; reformula la petición.";
  },
);

// ── Agente A: orquestador que descubre capacidades y delega ────────────────
function agenteOrquestador(descubrir: () => AgentCard, enviar: (t: Tarea) => Tarea): void {
  console.log("1) Descubro agentes disponibles (leo su Agent Card)…");
  const card = descubrir();
  console.log(`   → ${card.nombre} (${card.proveedor?.organizacion}) — habilidades: ${card.habilidades.map((h) => h.id).join(", ")}`);

  const puedeVuelos = card.habilidades.some((h) => h.id === "buscar-vuelos");
  if (!puedeVuelos) { console.log("   → No sabe buscar vuelos; no delego."); return; }

  console.log("2) Delego la tarea «busca vuelos MAD→BCN el 2026-07-10»…");
  const tarea: Tarea = {
    id: `tarea-${Math.random().toString(36).slice(2, 8)}`,
    agenteDestino: card.nombre,
    mensaje: "Busca vuelos MAD→BCN el 2026-07-10",
    estado: "enviada",
  };
  const resultado = enviar(tarea);
  console.log(`3) Estado: ${resultado.estado}`);
  console.log(`4) Resultado recibido por el orquestador:\n   “${resultado.resultado}”`);
}

agenteOrquestador(
  () => agenteViajes.publicarTarjeta(),
  (t) => agenteViajes.recibirTarea(t.id, t.mensaje),
);

console.log(`
Lección:
  · A2A = descubrimiento (Agent Card) + tareas con ciclo de vida + streaming.
  · Cada agente conserva sus tools/datos: A2A coordina, no acopla.
  · Diferencia con MCP: MCP conecta UN agente con sus herramientas;
    A2A conecta MUCHOS agentes entre sí. Son complementarios.`);
