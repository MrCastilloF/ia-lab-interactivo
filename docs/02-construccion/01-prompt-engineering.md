# 01 · Prompt engineering

> **Ruta de aprendizaje:** Tokens → LLM → Prompt Engineering → Agentes
> **Ejemplo ejecutable:** [`ejemplos/basico/03-prompt.ts`](../../ejemplos/basico/03-prompt.ts)
> **Laboratorio web:** pestaña *Laboratorios → Laboratorio de prompts*

## Definición concisa

Es el diseño deliberado de las instrucciones que recibe el modelo para obtener salidas útiles, repetibles y evaluables. No es «hablarle bonito»: es ingeniería de interfaz con un sistema probabilístico.

## La estructura que funciona

```
Rol:        quién es el asistente (Actúa como…)
Contexto:   el material de trabajo (texto, datos, ejemplos previos)
Tarea:      qué debe hacer, en verbo claro (Resume, Extrae, Compara…)
Restricciones: límites (máx. palabras, tono, qué NO hacer)
Formato:    cómo debe ser la salida (viñetas, tabla, JSON)
Ejemplo:    1–3 casos resueltos (few-shot) si el formato es crítico
```

## Técnicas establecidas (verificables en guías oficiales de proveedores)

- **Zero-shot:** solo instrucción. Base para todo lo demás.
- **Few-shot:** 1–3 ejemplos entrada→salida. Estabiliza formatos (JSON, tablas).
- **Instrucciones negativas acotadas:** «no añadas información externa» funciona mejor dentro de un prompt con contexto (como en RAG) que como orden mágica.
- **Descomposición:** pedir pasos intermedios cuando la tarea encadena razonamiento (p. ej. «primero clasifica, después resume»). Evita fórmulas de «piensa paso a paso» como talismán: úsalas cuando el caso lo justifique y evalúa.
- **Versionado:** guarda prompts como código (en este repo: plantillas en TS) y mide cada cambio con casos reales.

## Parámetros que acompañan al prompt

| Parámetro | Efecto práctico |
|---|---|
| `temperature` baja (0–0.3) | Respuestas más deterministas: clasificación, extracción, datos |
| `temperature` alta (≈0.7–1+) | Más variedad: ideación, borradores creativos |
| `top_p` | Recorte del muestreo por masa de probabilidad (alternativa a temperature) |

Consulta los rangos exactos en la documentación del proveedor: no todos aceptan los mismos valores ni semántica.

## Errores comunes

- ❌ Prompts vagos («resume esto» sin texto ni formato).
- ❌ Pedir «sé preciso» sin dar contexto: la precisión nace de los datos, no del adjetivo.
- ❌ Cambiar prompt y modelo a la vez: imposible saber qué mejoró.
- ❌ Sin casos de prueba: sin evaluación, cada «mejora» es una opinión.

## Siguiente paso

[`02-rag.md`](02-rag.md) — cuando el prompt necesita tus datos.
