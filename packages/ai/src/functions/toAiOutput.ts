import { isFunction, isObjectNotArray, isString } from '@dxtmisha/functional-basic'
import {
  jsonSchema,
  Output,
  zodSchema,
  type FlexibleSchema,
  type JSONSchema7,
  type OutputInterface
} from 'ai'
import type {
  AiObjectSchema,
  AiSchemaInput,
  AiSchemaOptions
} from '../types/aiTypes'

/**
 * Checks whether an `AiObjectSchema` value is an `AiSchemaOptions` wrapper `{ schema, name?, description? }`
 * rather than a direct schema or raw `JSONSchema7` object.
 *
 * Проверяет, является ли значение `AiObjectSchema` обёрткой `AiSchemaOptions` `{ schema, name?, description? }`,
 * а не прямой схемой или объектом `JSONSchema7`.
 * @param input schema input or options wrapper / входная схема или объект опций схемы
 * @returns true if input is an options wrapper / true, если передан объект опций схемы
 */
function isAiSchemaOptions<TOutput>(
  input: AiObjectSchema<TOutput>
): input is AiSchemaOptions<TOutput> {
  return isObjectNotArray(input)
    && 'schema' in input
    && input.schema !== undefined
    && !('~standard' in input)
    && !('$schema' in input)
    && !('_def' in input && 'safeParseAsync' in input)
    && !('jsonSchema' in input && Object.getOwnPropertySymbols(input).length > 0)
    && !('properties' in input)
    && !('type' in input && isString(input.type))
}

/**
 * Normalizes a schema input (Zod, Standard Schema, AI SDK `Schema`, `LazySchema`, or plain `JSONSchema7`)
 * into a Vercel AI SDK `FlexibleSchema<TOutput>`.
 *
 * Нормализует входную схему (Zod, Standard Schema, `Schema` AI SDK, `LazySchema` или `JSONSchema7`)
 * в совместимую с Vercel AI SDK схему `FlexibleSchema<TOutput>`.
 * @param schema input schema / входная схема
 * @returns normalized flexible schema / нормализованная схема `FlexibleSchema`
 */
function toFlexibleSchema<TOutput>(
  schema: AiSchemaInput<TOutput>
): FlexibleSchema<TOutput> {
  if (isFunction(schema)) {
    return schema
  }

  if (isObjectNotArray(schema)) {
    if ('~standard' in schema) {
      return schema as FlexibleSchema<TOutput>
    }

    if ('jsonSchema' in schema && Object.getOwnPropertySymbols(schema).length > 0) {
      return schema as FlexibleSchema<TOutput>
    }

    if (
      '_def' in schema
      && 'safeParseAsync' in schema
      && isFunction((schema as Record<string, unknown>).safeParseAsync)
    ) {
      return zodSchema(schema as unknown as Parameters<typeof zodSchema<TOutput>>[0])
    }
  }

  return jsonSchema<TOutput>(schema as JSONSchema7)
}

/**
 * Converts an `AiObjectSchema<TOutput>` (Zod, Standard Schema, AI SDK `Schema`, raw `JSONSchema7`, or `AiSchemaOptions`)
 * into a Vercel AI SDK `Output.object(...)` specification for structured JSON generation.
 *
 * Преобразует `AiObjectSchema<TOutput>` (Zod, Standard Schema, `Schema` AI SDK, `JSONSchema7` или `AiSchemaOptions`)
 * в спецификацию `Output.object(...)` Vercel AI SDK для гарантированной генерации JSON по схеме.
 * @param input target schema or schema options / целевая схема или опции схемы
 * @returns Vercel AI SDK structured output specification / спецификация структурированного вывода Vercel AI SDK
 */
export function toAiOutput<TOutput = Record<string, unknown>>(
  input: AiObjectSchema<TOutput>
): OutputInterface<TOutput> {
  if (isAiSchemaOptions(input)) {
    return Output.object<TOutput>({
      schema: toFlexibleSchema<TOutput>(input.schema),
      ...(input.name !== undefined ? { name: input.name } : {}),
      ...(input.description !== undefined ? { description: input.description } : {})
    })
  }

  return Output.object<TOutput>({
    schema: toFlexibleSchema<TOutput>(input)
  })
}
