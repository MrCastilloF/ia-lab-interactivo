# 03 · Fine-tuning

> **Ruta de aprendizaje:** LLM → RAG → Fine-tuning → Evaluación
> **Sin ejemplo ejecutable propio:** el ajuste real requiere datos, GPU/servicio y coste; aquí va la guía de decisión y el proceso, sin inventar APIs.

## Definición concisa

Es continuar el entrenamiento de un modelo ya entrenado ajustando (parte de) sus pesos con un conjunto de datos específico, para especializar su **comportamiento**: formato de salida estable, estilo, dominio o tarea repetitiva. Hay variantes como el ajuste completo y métodos eficientes en parámetros (familia LoRA/QLoRA) que actualizan adaptadores pequeños sobre el modelo base.

## Cuándo SÍ aporta (casos establecidos)

- El **formato** debe ser consistente a la primera (p. ej. siempre un JSON concreto con los campos exactos) y el prompt/few-shot no basta.
- El **estilo o terminología** de dominio es muy específico y repetitivo.
- Tienes **muchos ejemplos de calidad** entrada→salida (cientos/miles, limpios) y un set de evaluación para medir.

## Cuándo NO (errores frecuentes)

- ❌ «Quiero que sepa mis documentos» → eso es **RAG**. El fine-tuning no es una base de conocimiento fiable ni actualizable al minuto.
- ❌ «El prompt da igual»: sin buenos datos etiquetados, el ajuste amplifica el ruido.
- ❌ Sin evaluación previa del modelo base: no sabrás si mejoró o a qué precio (latencia, coste, regresiones).

## Orden de intentos recomendado (práctica habitual)

```
1) Prompt bien diseñado (+ few-shot)
2) RAG si el problema son TUS datos/conocimiento
3) Fine-tuning si el problema es comportamiento/formato consistente
4) (Ente caso) re-evaluar en cada paso con el mismo set de casos
```

## Proceso mínimo responsable

1. Define la tarea exacta y el formato de salida esperado.
2. Construye el dataset (limpieza, desduplicado, reparto train/eval).
3. Ajusta el modelo base adecuado (tamaño/coste frente a calidad medida).
4. Evalúa contra el base y contra tu prompt anterior, con las mismas pruebas.
5. Despliega con monitorización: un modelo ajustado envejece si cambian tus datos/estilo.

> **Datos no seguros → omitidos a propósito:** no se listan aquí precios, proveedores concretos con planes, ni parámetros de APIs de fine-tuning, porque cambian y varían por región/producto. Consulta la documentación vigente del servicio que vayas a usar y verifica cualquier cifra antes de presupuestar.

## Relación con el resto del mapa

- **RAG** aporta conocimiento; **fine-tuning** aporta conducta. Se pueden combinar.
- **Agentes:** el ajuste no sustituye herramientas ni permisos.

## Siguiente paso

[`04-agentes-y-herramientas.md`](04-agentes-y-herramientas.md) · Ejemplo: [`ejemplos/avanzado/01-agente-herramientas.ts`](../../ejemplos/avanzado/01-agente-herramientas.ts)
