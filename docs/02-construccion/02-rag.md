# 02 · RAG (Retrieval-Augmented Generation)

> **Ruta de aprendizaje:** Embeddings → Búsqueda vectorial → RAG → Evaluación
> **Ejemplos ejecutables:** [`ejemplos/medio/01-chunking.ts`](../../ejemplos/medio/01-chunking.ts) · [`02-rag-en-memoria.ts`](../../ejemplos/medio/02-rag-en-memoria.ts)
> **Diagrama:** [`docs/diagramas/rag.svg`](../diagramas/rag.svg)

## Definición concisa

Patrón de arquitectura que combina **recuperación** de documentos con **generación**: antes de responder, el sistema busca fragmentos relevantes de una colección (tuya) y los inyecta como contexto en el prompt. El modelo responde *con esos fragmentos delante*, lo que habilita datos privados/actualizados y reduce invenciones sobre ese dominio.

## Las dos fases (no las confundas)

### Fase offline — indexar (una vez, con actualizaciones incrementales)

```
documentos ─▶ limpieza ─▶ chunking ─▶ embeddings ─▶ índice vectorial (+ metadatos)
```

- **Chunking:** fragmentos de ~300–800 tokens con solape del 10–20 % es un punto de partida habitual (no una ley: mídelo). Respeta estructura (títulos, código) cuando puedas.
- **Metadatos por fragmento:** fuente, página/sección, fecha, permisos. Los usarás para filtrar y citar.

### Fase online — consultar (cada pregunta)

```
pregunta ─▶ embedding ─▶ top-k similares ─▶ prompt: instrucciones + contexto citado + pregunta ─▶ LLM ─▶ respuesta con citas
```

## Piezas y decisiones que más importan

1. **Modelo de embeddings:** elige por idioma/dominio y verifica soporte (p. ej. multilingüe si tu corpus lo es). No mezcles modelos en el mismo índice.
2. **k (cuántos fragmentos):** más contexto ≠ mejor. k pequeño y chunks adecuados suelen ganar en precisión y coste.
3. **Prompt de grounding:** «Responde solo con el contexto; si no está, dilo» + formato de cita `[1]`.
4. **Evaluación:** conjunto de preguntas reales con respuestas esperadas; mide recuperación y respuesta por separado (puede fallar cualquiera de las dos fases).

## Ejemplo de este repo

[`02-rag-en-memoria.ts`](../../ejemplos/medio/02-rag-en-memoria.ts) implementa el pipeline completo con pseudo-embeddings locales (sin claves): sustituye `pseudoEmbedding()` por un modelo real y `indice` en memoria por tu base vectorial. El resto del flujo no cambia.

## Errores comunes

- ❌ Chunks gigantes «por si acaso»: recuperas ruido y encareces el prompt.
- ❌ Sin citas ni fuentes: imposible auditar ni corregir al sistema.
- ❌ Evaluar solo la respuesta final: si el problema es la recuperación, «arreglar el prompt» no lo resuelve.
- ❌ Indexar sin control de acceso: en productos reales filtra fragmentos por permisos del usuario.

## Alternativas/complementos honestos

- **Prompt directo:** si el documento cabe en contexto y es único, RAG es sobreingeniería.
- **Fine-tuning:** enseña *comportamiento/formato*, no memoriza tus documentos de forma fiable (ver siguiente tema).
- **Búsqueda híbrida** (vectorial + léxica BM25): práctica común y mejorable; verifica el soporte en tu motor concreto.

## Siguiente paso

[`03-fine-tuning.md`](03-fine-tuning.md) — cuándo (y cuándo no) ajustar el modelo.
