// md5:18e4759647cc0df63ae2ba7ca82d9723 true
import { type OutputInterface } from 'ai';
/** Converts an `AiObjectSchema` (Zod, Standard Schema, AI SDK `Schema`, `LazySchema`, `JSONSchema7`, or `AiSchemaOptions`) into a Vercel AI SDK `Output.object` specification for structured JSON generation. @keywords ai, output, schema, json, structured, zod, json-schema */
export declare function toAiOutput<TOutput = Record<string, unknown>>(input: AiObjectSchema<TOutput>): OutputInterface<TOutput>;