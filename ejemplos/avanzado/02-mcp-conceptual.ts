// Nivel avanzado · 02 · MCP conceptual (cómo se publica una herramienta)
// Qué enseña: el modelo cliente/servidor de MCP (Model Context Protocol, de
// Anthropic, 2024): un servidor publica tools/recursos y cualquier cliente
// compatible puede usarlos sin conocer tu implementación.
// Por qué importa: convierte integraciones a medida en piezas reutilizables.
//
// Ejecutar:  node ejemplos/avanzado/02-mcp-conceptual.ts   (sin red ni SDK)
//
// OJO (verificado): esto es una SIMULACIÓN fiel del flujo, no el protocolo
// real sobre la wire (JSON-RPC 2.0 + transporte stdio/SSE). Para conectar un
// cliente MCP real usa un SDK oficial (p. ej. el de Anthropic o el de
// TypeScript de la comunidad) y la especificación vigente. No inventes
// métodos: descúbrelos siempre con el handshake/listTools del servidor.

interface ToolMCP {
  nombre: string;
  descripcion: string;
  esquemaEntrada: Record<string, string>; // tipo por parámetro (didáctico)
  ejecutar(args: Record<string, unknown>): unknown;
}

/** Servidor MCP didáctico: publica herramientas, recursos y prompts. */
class ServidorMCPDemo {
  private tools = new Map<string, ToolMCP>();
  private recursos = new Map<string, string>();

  registrarTool(tool: ToolMCP): void { this.tools.set(tool.nombre, tool); }
  registrarRecurso(uri: string, contenido: string): void { this.recursos.set(uri, contenido); }

  // Equivalente conceptual a tools/list
  listarTools(): Array<{ nombre: string; descripcion: string; esquemaEntrada: Record<string, string> }> {
    return [...this.tools.values()].map(({ nombre, descripcion, esquemaEntrada }) => ({ nombre, descripcion, esquemaEntrada }));
  }

  // Equivalente conceptual a tools/call (con validación, como debe hacer un servidor real)
  llamarTool(nombre: string, args: Record<string, unknown>): unknown {
    const tool = this.tools.get(nombre);
    if (!tool) throw new Error(`Tool desconocida: ${nombre}`);
    for (const [param, tipo] of Object.entries(tool.esquemaEntrada)) {
      if (!(param in args)) throw new Error(`Falta el parámetro obligatorio: ${param}`);
      if (typeof args[param] !== tipo) throw new Error(`Parámetro ${param}: se esperaba ${tipo}, llegó ${typeof args[param]}`);
    }
    return tool.ejecutar(args);
  }

  leerRecurso(uri: string): string {
    const contenido = this.recursos.get(uri);
    if (contenido === undefined) throw new Error(`Recurso desconocido: ${uri}`);
    return contenido;
  }
}

/** Cliente MCP didáctico: descubre y usa lo publicado por el servidor. */
class ClienteMCPDemo {
  private servidor: ServidorMCPDemo;
  constructor(servidor: ServidorMCPDemo) { this.servidor = servidor; }

  descubrirTools() { return this.servidor.listarTools(); }
  usarTool(nombre: string, args: Record<string, unknown>) { return this.servidor.llamarTool(nombre, args); }
  leerRecurso(uri: string) { return this.servidor.leerRecurso(uri); }
}

// ── Servidor: publica herramientas de un inventario ficticio pero realista ─
const servidor = new ServidorMCPDemo();
servidor.registrarTool({
  nombre: "stock_producto",
  descripcion: "Consulta el stock disponible de un producto",
  esquemaEntrada: { producto: "string" },
  ejecutar({ producto }) {
    const inv = { "teclado mecánico": 14, "monitor 27\"": 3, "ratón inalámbrico": 0 };
    const stock = inv[producto as string];
    return stock === undefined ? { encontrado: false } : { encontrado: true, stock };
  },
});
servidor.registrarTool({
  nombre: "precio_producto",
  descripcion: "Devuelve el precio de un producto en EUR",
  esquemaEntrada: { producto: "string" },
  ejecutar({ producto }) {
    const precios: Record<string, number> = { "teclado mecánico": 79, "monitor 27\"": 249, "ratón inalámbrico": 39 };
    return { producto, precioEur: precios[producto as string] ?? null };
  },
});
servidor.registrarRecurso("inventario://resumen", "3 productos · última actualización: hoy 09:00");

// ── Cliente: descubre y usa (así trabajan Claude Desktop, IDEs con MCP, etc.)
const cliente = new ClienteMCPDemo(servidor);
console.log("Tools descubiertas automáticamente:");
for (const t of cliente.descubrirTools()) {
  console.log(`  · ${t.nombre}(${Object.keys(t.esquemaEntrada).join(", ")}) — ${t.descripcion}`);
}
console.log("\nLlamadas:");
console.log(" stock_producto:", cliente.usarTool("stock_producto", { producto: "monitor 27\"" }));
console.log(" precio_producto:", cliente.usarTool("precio_producto", { producto: "ratón inalámbrico" }));
console.log(" recurso:", cliente.leerRecurso("inventario://resumen"));

try {
  cliente.usarTool("stock_producto", {}); // sin el parámetro obligatorio
} catch (e) {
  console.log("\nValidación del servidor (correcto):", (e as Error).message);
}

console.log(`
Lección:
  · MCP separa CAPACIDAD (servidor) de CONSUMO (cliente/LLM): publicas una vez,
    muchos clientes lo reutilizan (apps de chat, IDEs, otros agentes).
  · El servidor valida SIEMPRE entradas: el cliente/LLM puede equivocarse.
  · Para usar MCP real: SDK oficial + especificación vigente, no esta demo.`);
