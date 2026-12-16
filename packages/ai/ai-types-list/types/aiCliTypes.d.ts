// md5:87a7fc31b7958164793773bda5e1537d true
import type { ChildProcess } from 'node:child_process';
import type { LanguageModel } from 'ai';
export type AiCliLanguageModel = Extract<LanguageModel, {
    specificationVersion: 'v4';
}>;
/** Supported HTTP(S) URL patterns forwarded directly without SDK pre-download @keywords supportedUrls, http, https, streaming */
export declare const AI_SUPPORTED_HTTP_URLS: AiCliLanguageModel['supportedUrls'];
export type AiCliCallOptions = Parameters<AiCliLanguageModel['doGenerate']>[0];
export type AiCliPromptMessages = AiCliCallOptions['prompt'];
export type AiCliPromptMessage = AiCliPromptMessages[number];
export type AiCliNonSystemMessage = Exclude<AiCliPromptMessage, {
    role: 'system';
}>;
export type AiCliContentPart = AiCliNonSystemMessage['content'][number];
export type AiCliPromptSection = {
    role: string;
    text: string;
};
export type AiCliGenerateResult = Awaited<ReturnType<AiCliLanguageModel['doGenerate']>>;
export type AiCliStreamResult = Awaited<ReturnType<AiCliLanguageModel['doStream']>>;
export type AiCliStreamPart = AiCliStreamResult['stream'] extends ReadableStream<infer TPart> ? TPart : never;
export type AiCliUsage = AiCliGenerateResult['usage'];
export type AiCliOutputFormat = 'json' | 'stream-json';
/** Metadata descriptor identifying a CLI provider @keywords provider, cli, descriptor, metadata */
export type AiCliDescriptor = {
    /** Provider identifier for SDK metadata and ErrorCenter group */
    providerId: string;
    /** Human-readable CLI name for error messages */
    displayName: string;
    /** Key under `providerOptions` for CLI-specific settings */
    optionsKey: string;
    /** Default CLI executable command */
    defaultCommand: string;
};
/** Spawned CLI child process handle with cleanup callback @keywords spawn, childProcess, cleanup */
export type AiCliSpawnedProcess = {
    /** Node.js child process instance */
    childProcess: ChildProcess;
    /** Removes abort listeners and timeout timers */
    cleanup: () => void;
};
/** Normalized streaming action produced by a CLI parser for a single NDJSON line @keywords stream, action, ndjson, parser */
export type AiCliStreamAction = {
    /** Recognized event emitting no stream output */
    type: 'ignore';
} | {
    /** Response metadata event */
    type: 'metadata';
    /** Session or conversation identifier */
    id: string;
} | {
    /** Incremental text delta event */
    type: 'text-delta';
    /** Incremental text chunk */
    delta: string;
} | {
    /** Terminal result event */
    type: 'result';
    /** Fallback response text when no deltas were emitted */
    response?: string;
    /** Raw finish status string */
    finishStatus?: string;
    /** Normalized Vercel AI SDK v4 token usage metrics */
    usage?: AiCliUsage;
    /** Error message for failed terminal status */
    errorMessage?: string;
    /** Raw payload details for ErrorCenter reports */
    errorDetails?: unknown;
};
/** Mutable state tracked across a single streaming CLI execution @keywords stream, state, execution, decoder */
export type AiCliStreamState = {
    /** Web stream controller */
    controller: ReadableStreamDefaultController<AiCliStreamPart>;
    /** Model identifier for metadata */
    displayModelId: string;
    /** Unique text block identifier */
    textBlockId: string;
    /** Buffered incomplete NDJSON line */
    lineBuffer: string;
    /** Captured stderr output */
    stderrText: string;
    /** Whether `text-start` has been emitted */
    textStarted: boolean;
    /** Whether any text delta has been emitted */
    hasEmittedText: boolean;
    /** Whether the stream is closed or errored */
    closed: boolean;
    /** Streaming UTF-8 decoder for stdout chunks */
    stdoutDecoder?: TextDecoder;
    /** Streaming UTF-8 decoder for stderr chunks */
    stderrDecoder?: TextDecoder;
    /** Final status string from `result` event */
    finishStatus?: string;
    /** Normalized token usage metrics from `result` event */
    usage?: AiCliUsage;
    /** Active spawned child process */
    activeProcess?: ChildProcess;
    /** Cleanup callback for abort and timeout listeners */
    activeCleanup?: () => void;
};
/** Mutable state tracked across a non-streaming CLI generation call @keywords generate, state, promise, decoder */
export type AiCliGenerateState = {
    /** Model identifier for metadata */
    displayModelId: string;
    /** Captured stdout output */
    stdoutText: string;
    /** Captured stderr output */
    stderrText: string;
    /** Whether the promise has settled */
    settled: boolean;
    /** Promise resolve callback */
    resolve: (value: AiCliGenerateResult) => void;
    /** Promise reject callback */
    reject: (reason: Error) => void;
    /** Streaming UTF-8 decoder for stdout chunks */
    stdoutDecoder?: TextDecoder;
    /** Streaming UTF-8 decoder for stderr chunks */
    stderrDecoder?: TextDecoder;
    /** Cleanup callback for abort and timeout listeners */
    cleanup?: () => void;
};