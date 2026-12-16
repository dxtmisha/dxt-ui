// md5:56fbfb54dfb18861fa369e9023474546 true
import type { ModelMessage } from 'ai';
/** Stateless AI client extending `AiBase` for single-request text, structured JSON, tool-calling, and streaming generation via Vercel AI SDK. @keywords ai client, single request, generateText, streamText, vercel ai sdk */
export declare class AiSingle extends AiBase {
    /** Generates AI response text via `generateText()` with accumulated context, `maxRetries`, `timeoutMs`, abort signal, and configurable error handling. @keywords generate text, ai response, generateText, completion */
    generate(contents?: string, exitOnError?: boolean, abortSignal?: AbortSignal): Promise<string>;
    /** Streams typed generation events (`text`, `reasoning`, `tool-call`, `tool-result`, `error`, `finish`) via `streamText()`. @keywords stream events, full stream, streamText, reasoning, tool call */
    generateFullStream(contents?: string, abortSignal?: AbortSignal): AsyncGenerator<AiStreamEvent>;
    /** Generates and returns a schema-validated structured object via `Output.object()`, or `undefined` when aborted, unconfigured, or failed. @keywords generate object, structured output, json schema, zod, validation */
    generateObject<TOutput = Record<string, unknown>>(schema: AiObjectSchema<TOutput>, contents?: string, exitOnError?: boolean, abortSignal?: AbortSignal): Promise<TOutput | undefined>;
    /** Generates a schema-validated structured object and returns full `AiGenerateResult` with `output`, `status`, raw `text`, `usage`, `finishReason`, tool calls, and `error`. @keywords generate object result, structured output, metadata, usage, finishReason */
    generateObjectResult<TOutput = Record<string, unknown>>(schema: AiObjectSchema<TOutput>, contents?: string, exitOnError?: boolean, abortSignal?: AbortSignal): Promise<AiGenerateResult<TOutput>>;
    /** Executes single-request AI generation and returns full `AiGenerateResult` with `status`, `text`, `usage`, `finishReason`, tool metadata, and `error`. @keywords generate result, metadata, usage, tool execution, finishReason */
    generateResult(contents?: string, exitOnError?: boolean, abortSignal?: AbortSignal): Promise<AiGenerateResult>;
    /** Streams generated text chunks incrementally via Vercel AI SDK `streamText()`. @keywords stream text, text chunks, async generator, streamText */
    generateStream(contents?: string, abortSignal?: AbortSignal): AsyncGenerator<string>;
}