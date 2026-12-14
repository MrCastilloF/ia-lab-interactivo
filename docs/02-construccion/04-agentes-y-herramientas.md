# 04 · Agentes de IA y herramientas

> **Ruta de aprendizaje:** Prompt Engineering → Agentes → MCP/A2A → APIs
> **Ejemplo ejecutable:** [`ejemplos/avanzado/01-agente-herramientas.ts`](../../ejemplos/avanzado/01-agente-herramientas.ts)

## Definición concisa

Un **agente** es un sistema donde un LLM (o una política de decisión) usa **herramientas** —funciones, APIs, bases de datos, buscadores— en un bucle hasta cumplir un objetivo: planifica, actúa, observa el resultado y decide el siguiente paso.

## El bucle esencial

```
objetivo ─▶ ┌──────────────┐    herramienta     ┌────────────┐
            │  decidir     │ ─────────────────▶ │ ejecutar   │
            │ (plan)       │ ◀───────────────── │ (tu código)│
            └──────────────┘   observación      └────────────┘
                  ▲                                   │
                  └──────── ¿objetivo cumplido? ──────┘
                      NO: repetir (con límite) · SÍ: terminar
```

## Piezas

| Pieza | Rol |
|---|---|
| **Modelo/prompts** | Decide qué hacer y con qué argumentos (function/tool calling) |
| **Herramientas** | Funciones tipadas que ejecutan acciones reales |
| **Validación** | Tu servidor comprueba tipos, permisos y límites ANTES de ejecutar |
| **Memoria/contexto** | Historial de pasos y observaciones del bucle |
| **Guardarraíles** | Máx. pasos, timeouts, presupuesto, confirmación humana en acciones sensibles |

## Cómo se conectan hoy las herramientas

La capacidad de *function calling* forma parte de las APIs de los grandes proveedores (cada proveedor define su formato exacto: consulta su documentación). Encima de ello:

- **MCP** estandariza cómo se *publican* herramientas/datos para que cualquier cliente compatible los consuma.
- **A2A** estandariza cómo los *agentes* se descubren y se delegan tareas entre sí.

Ver [`../03-sistemas/02-a2a-y-mcp.md`](../03-sistemas/02-a2a-y-mcp.md) y los ejemplos avanzados 02/03.

## Errores comunes

- ❌ Ejecutar lo que propone el modelo sin validar (riesgo de seguridad real: el modelo puede alucinar argumentos).
- ❌ Bucles sin límite de pasos/coste: un agente desbocado quema tokens y tiempo.
- ❌ Darle herramientas de escritura/borrado sin confirmación ni registro (auditoría).
- ❌ Evaluar solo el resultado final: registra qué tool llamó, con qué args y qué observó.

## Patrón de seguridad mínimo

```
modelo propone llamada ─▶ validar esquema+permisos ─▶ ejecutar ─▶ registrar ─▶ devolver observación
```

## Siguiente paso

APIs y proveedores: [`../03-sistemas/01-apis-abiertas.md`](../03-sistemas/01-apis-abiertas.md) · Cliente tipo en [`ejemplos/medio/03-cliente-api.ts`](../../ejemplos/medio/03-cliente-api.ts)
