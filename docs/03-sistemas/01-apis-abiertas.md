# 01 · APIs abiertas y proveedores de modelos

> **Ruta de aprendizaje:** LLM → APIs abiertas → Agentes → Despliegue
> **Ejemplo ejecutable:** [`ejemplos/medio/03-cliente-api.ts`](../../ejemplos/medio/03-cliente-api.ts)

## Definición concisa

Los LLM se consumen normalmente mediante **APIs HTTP** de proveedores (OpenAI, Anthropic, Google…) o **modelos abiertos** que puedes autoalojar. La interfaz extendida en la industria sigue el patrón de *chat completions*: una lista de mensajes con roles, parámetros de generación y respuesta en texto (con streaming opcional).

## La interfaz común (verificable en la documentación pública)

```http
POST /v1/chat/completions
{
  "model": "<nombre-del-modelo>",
  "messages": [
    { "role": "system",    "content": "Instrucciones permanentes" },
    { "role": "user",      "content": "La petición actual" },
    { "role": "assistant", "content": "Respuestas previas (historial)" }
  ],
  "temperature": 0.2
}
                             │
respuesta ─▶ choices[0].message.content (texto generado)
```

- **system:** instrucciones de comportamiento que persisten en la conversación.
- **user/assistant:** historial. Tú mantienes el estado: nada se guarda «en la nube del modelo» entre llamadas salvo que uses funciones de estado del proveedor.
- **temperature/top_p:** muestreo (ver prompt engineering). Rangos exactos según proveedor.
- **Streaming (SSE):** la respuesta llega por fragmentos (*deltas*), mejorando la latencia percibida.

## Proveedores y modelos abiertos (sin inventar cifras)

- **APIs gestionadas:** OpenAI, Anthropic, Google y otros exponen esta interfaz con su SDK y su catálogo de modelos; los nombres, precios y límites **cambian**: consulta siempre la documentación y la página de precios vigentes antes de presupuestar.
- **Modelos abiertos autoalojados:** proyectos como Llama (Meta), Qwen (Alibaba), Mistral o Gemma (Google) se autoalojan con runtimes como vLLM, llama.cpp u Ollama; muchos exponen una API **compatible** con el formato chat/completions, lo que permite intercambiar proveedor sin reescribir tu cliente (el patrón de [`03-cliente-api.ts`](../../ejemplos/medio/03-cliente-api.ts)).
- **Embeddings por API:** la mayoría de proveedores ofrecen endpoints de embeddings equivalentes (entrada texto → vector). Mismo aviso: verifica modelo y dimensiones vigentes en su documentación.

## Patrón recomendado: tu interfaz, su implementación

```ts
interface ProveedorLLM {
  completar(mensajes: Mensaje[], opciones?: OpcionesChat): Promise<string>;
}
// Hoy: OpenAI · Mañana: Anthropic/Google/modelo autoalojado = otra clase, mismo contrato.
```

Ventajas: cambias de proveedor sin tocar la lógica; puedes enrutar por coste/calidad; testeas con un simulado sin gastar tokens.

## Errores comunes

- ❌ Acoplar todo el código a llamadas directas del SDK de un proveedor.
- ❌ Historial sin límite: cada mensaje reenviado suma tokens (y coste) en cada llamada.
- ❌ Claves en el repositorio o en el cliente web publicado (en GitHub Pages **toda clave visible en el navegador es pública**).
- ❌ Presupuestar con precios memorizados de un artículo antiguo.

## Seguridad de claves

La demo de este repo **no usa claves** (todo local). En tus productos: clave solo en servidor o secret de CI, nunca en frontend estático; si la demo es 100 % cliente, simula o usa tu propio proxy con autenticación.

## Siguiente paso

[`02-a2a-y-mcp.md`](02-a2a-y-mcp.md) — protocolos abiertos entre sistemas y agentes.
