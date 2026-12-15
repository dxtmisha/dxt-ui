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
 * Checks whether an object is a Vercel AI SDK `Schema` instance created by `jsonSchema()` or `zodSchema()`.
 *
 * Проверяет, является ли объект экземпляром `Schema` Vercel AI SDK, созданным через `jsonSchema()` или `zodSchema()`.
 * @param value object to inspect / проверяемый объект
 * @returns true if value is an AI SDK `Schema` / true, если значение является `Schema` AI SDK
 */
function isSdkSchema(value: object): boolean {
  return 'jsonSchema' in value
    && Object.getOwnPropertySymbols(value).length > 0
}

/**
 * Checks whether an object matches a legacy Zod v3 schema (`_def` and callable `safeParseAsync`).
 *
 * Проверяет, соответствует ли объект устаревшей схеме Zod v3 (наличие `_def` и вызываемого метода `safeParseAsync`).
 * @param value object to inspect / проверяемый объект
 * @returns true if value is a Zod v3 schema / true, если значение является схемой Zod v3
 */
function isZodV3Schema(value: object): boolean {
  return '_def' in value
    && 'safeParseAsync' in value
    && isFunction((value as Record<string, unknown>).safeParseAsync)
}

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
    && !isZodV3Schema(input)
    && !isSdkSchema(input)
    && !('properties' in input)
    && !('type' in input && isString(input.type))
}

/**
 * Checks whether an `AiSchemaInput` value is a plain `JSONSchema7` object rather than a Vercel AI SDK `FlexibleSchema`
 * (Zod, Standard Schema, AI SDK `Schema`, or `LazySchema`).
 *
 * Проверяет, является ли значение `AiSchemaInput` обычным объектом `JSONSchema7`, а не `FlexibleSchema` Vercel AI SDK
 * (Zod, Standard Schema, `Schema` AI SDK или `LazySchema`).
 * @param schema schema input / входная схема
 * @returns true if input is a raw `JSONSchema7` object / true, если передан сырой объект `JSONSchema7`
 */
function isRawJsonSchema(schema: unknown): schema is JSONSchema7 {
  return isObjectNotArray(schema)
    && !('~standard' in schema)
    && !isZodV3Schema(schema)
    && !isSdkSchema(schema)
}

/**
 * Normalizes a schema input into a Vercel AI SDK `FlexibleSchema<TOutput>`,
 * wrapping raw `JSONSchema7` objects with `jsonSchema()` while forwarding native `FlexibleSchema` values directly.
 *
 * Нормализует входную схему в `FlexibleSchema<TOutput>` Vercel AI SDK,
 * оборачивая сырые объекты `JSONSchema7` через `jsonSchema()` и передавая нативные `FlexibleSchema` напрямую.
 * @param schema input schema / входная схема
 * @returns normalized flexible schema / нормализованная схема `FlexibleSchema`
 */
function toFlexibleSchema<TOutput>(
  schema: AiSchemaInput<TOutput>
): FlexibleSchema<TOutput> {
  if (
    isObjectNotArray(schema)
    && !('~standard' in schema)
    && isZodV3Schema(schema)
  ) {
    return zodSchema(schema as unknown as Parameters<typeof zodSchema<TOutput>>[0])
  }

  return isRawJsonSchema(schema)
    ? jsonSchema<TOutput>(schema)
    : schema as FlexibleSchema<TOutput>
}

/**
 * Converts an `AiObjectSchema<TOutput>` (Zod, Standard Schema, AI SDK `Schema`, `LazySchema`, raw `JSONSchema7`, or `AiSchemaOptions`)
 * into a Vercel AI SDK `Output.object(...)` specification for structured JSON generation.
 *
 * Преобразует `AiObjectSchema<TOutput>` (Zod, Standard Schema, `Schema` AI SDK, `LazySchema`, `JSONSchema7` или `AiSchemaOptions`)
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
