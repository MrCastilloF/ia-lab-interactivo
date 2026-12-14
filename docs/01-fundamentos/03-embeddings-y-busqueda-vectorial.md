# 03 · Embeddings y búsqueda vectorial

> **Ruta de aprendizaje:** Tokens → Embeddings → Búsqueda vectorial → RAG
> **Ejemplo ejecutable:** [`ejemplos/basico/02-similitud.ts`](../../ejemplos/basico/02-similitud.ts)
> **Laboratorio web:** pestaña *Laboratorios → Búsqueda semántica* (versión didáctica sin modelo real)

## Definición concisa

Un **embedding** es un vector de números que representa el significado de un texto (o imagen/audio). Textos con significado parecido producen vectores cercanos en ese espacio. La **búsqueda vectorial** es recuperar los vectores más cercanos a una consulta dentro de una colección grande.

## Cómo se mide la cercanía

La métrica habitual es la **similitud coseno**: el coseno del ángulo entre dos vectores.

- `1` → misma dirección (significado muy parecido)
- `0` → vectores ortogonales (sin relación)
- `-1` → direcciones opuestas

En [`02-similitud.ts`](../../ejemplos/basico/02-similitud.ts) ves el cálculo completo con vectores inventados y legibles. En producción el mecanismo es idéntico; cambia quién genera el vector (un modelo de embeddings y vectores de cientos/miles de dimensiones).

## Búsqueda exacta vs aproximada (ANN)

- **Exacta (k-NN por fuerza bruta):** compara la consulta contra todos los vectores. Correcta y viable para colecciones pequeñas (miles).
- **Aproximada (ANN):** índices como **HNSW** (grafos de navegación) o **IVF** (particionamiento en clústeres) sacrifican un poco de precisión a cambio de velocidad a gran escala. Son las opciones habituales en motores y bases vectoriales actuales (verifica la documentación del producto concreto que elijas).

## Pipeline mínimo

```
documentos ─▶ trocear (chunking) ─▶ vectorizar ─▶ índice vectorial
                                                        ▲
pregunta ─────────────────── vectorizar ────────────────┘
                         top-k vecinos ─▶ (a RAG)
```

## Cuándo usar cada cosa

| Caso | Enfoque |
|---|---|
| < miles de fragmentos, demo interna | Búsqueda en memoria (fuerza bruta) |
| Millones de vectores, baja latencia | Base vectorial con índice ANN (HNSW/IVF) |
| Filtrado por metadatos (fecha, autor) | Vectorial + filtros (verifica soporte de tu motor) |

## Errores comunes

- ❌ Comparar vectores generados por **modelos distintos** (no viven en el mismo espacio).
- ❌ Olvidar normalizar cuando tu métrica lo exige (coseno sí; euclídea depende).
- ❌ No guardar **metadatos** (fuente, página, fecha): sin ellos no puedes citar ni filtrar.

## Siguiente paso

[`../02-construccion/02-rag.md`](../02-construccion/02-rag.md) · Ejemplo completo: [`ejemplos/medio/02-rag-en-memoria.ts`](../../ejemplos/medio/02-rag-en-memoria.ts)
