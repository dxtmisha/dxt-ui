// md5:d6284024d55a2aca31889c63a90b0ebe true
import type { CallSettings, FinishReason, FlexibleSchema, generateText, JSONSchema7, LanguageModel, LanguageModelUsage, ModelMessage, OutputInterface, StopCondition, ToolChoice, ToolSet, TypedToolCall, TypedToolResult } from 'ai';
export type AiFileItem = {
    mime: string;
    filename?: string;
    base64?: string;
    url?: string;
};
export type AiFileList = AiFileItem[];
export type AiImageItem = {
    mime: string;
    filename?: string;
    base64?: string;
    url?: string;
};
export type AiImageList = AiImageItem[];
/** Image compression options for accumulated AI images. @keywords compress image resize */
export type AiImageCompressOptions = {
    /** Max width or height in px (defaults to 1280). */
    maxSize?: number;
    /** Target output MIME type (e.g. 'image/jpeg', 'image/webp'). */
    mime?: string;
};
/** Default maximum image dimension in pixels for compression. @keywords compress image */
export declare const AI_IMAGE_COMPRESS_MAX_SIZE = 1280;
/** Default max tool-calling loop steps when `stopWhen` is omitted. @keywords tools steps */
export declare const AI_DEFAULT_TOOL_MAX_STEPS = 5;
export type AiLogLevel = 'log' | 'error';
export type AiLoggerHandler = (level: AiLogLevel, message: string, ...args: unknown[]) => void;
/** Logger config: `true` (console), `false` (disabled), or custom handler. @keywords logger */
export type AiLoggerOption = boolean | AiLoggerHandler;
/** Multi-step tool-calling stop condition: step count, `StopCondition`, or array. @keywords stopWhen tools */
export type AiStopWhen = number | StopCondition<ToolSet> | ReadonlyArray<StopCondition<ToolSet>>;
/** Resolved Vercel AI SDK tool execution parameters from `AiTools.toCallParams()`. @keywords tools toolChoice stopWhen */
export type AiToolCallParams = {
    tools?: ToolSet;
    toolChoice?: ToolChoice<ToolSet>;
    stopWhen?: StopCondition<ToolSet> | Array<StopCondition<ToolSet>>;
};
/** Deeply readonly-compatible `JSONSchema7` supporting `as const` schema literals. @keywords json schema */
export type AiJsonSchema = JSONSchema7 | {
    readonly [K in keyof JSONSchema7]: JSONSchema7[K] extends Array<infer TItem> | undefined ? ReadonlyArray<TItem> | undefined : JSONSchema7[K] extends Record<string, unknown> | undefined ? Readonly<Record<string, unknown>> | undefined : JSONSchema7[K];
};
/** Input schema for structured generation (Zod, Standard Schema, AI SDK Schema, or `JSONSchema7`). @keywords schema structured output */
export type AiSchemaInput<TOutput = unknown> = FlexibleSchema<TOutput> | AiJsonSchema;
/** Structured output schema config with optional provider guidance metadata. @keywords schema structured output */
export type AiSchemaOptions<TOutput = unknown> = {
    schema: AiSchemaInput<TOutput>;
    name?: string;
    description?: string;
};
/** Schema argument accepted by structured generation methods (`generateObject` / `generateObjectResult`). @keywords schema generateObject */
export type AiObjectSchema<TOutput = unknown> = AiSchemaInput<TOutput> | AiSchemaOptions<TOutput>;
/** Standard Vercel AI SDK call settings with `providerOptions`. @keywords call options providerOptions */
export type AiCallOptions = Omit<CallSettings, 'headers'> & Pick<Parameters<typeof generateText>[0], 'providerOptions'>;
/** Cumulative token usage aggregated across multiple generation requests. @keywords usage tokens */
export type AiTotalUsage = {
    inputTokens: number;
    outputTokens: number;
    totalTokens: number;
    requests: number;
};
/** Typed stream event emitted by `generateFullStream()` and `sendFullStream()`. @keywords stream event reasoning tool-call */
export type AiStreamEvent = {
    type: 'text';
    text: string;
} | {
    type: 'reasoning';
    text: string;
} | {
    type: 'tool-call';
    toolCall: TypedToolCall<ToolSet>;
} | {
    type: 'tool-result';
    toolResult: TypedToolResult<ToolSet>;
} | {
    type: 'finish';
    result: AiGenerateResult<undefined>;
} | {
    type: 'error';
    error: unknown;
};
/** Optional metadata attached to a stored conversation message entry. @keywords message metadata */
export type AiMessageMeta = {
    /** Unique message ID (auto-generated if omitted). */
    id?: string;
    /** Creation timestamp in ms (defaults to `Date.now()`). */
    createdAt?: number;
    usage?: LanguageModelUsage;
    model?: string;
};
/** Stored conversation entry combining `ModelMessage` with serializable metadata. @keywords message entry history */
export type AiMessageEntry = {
    id: string;
    createdAt: number;
    message: ModelMessage;
    usage?: LanguageModelUsage;
    model?: string;
};
/** Serializable snapshot of `AiMessages` history. @keywords messages snapshot persistence */
export type AiMessagesSnapshot = {
    messages: AiMessageEntry[];
    maxMessages?: number;
    /** Drop leading non-user messages when trimming. */
    trimToUserStart?: boolean;
};
/** Serializable `AiChat` session snapshot for persistence (`localStorage`, Redis, DB). @keywords chat snapshot persistence */
export type AiChatSnapshot = {
    version: 1;
    system?: string;
    messages: AiMessageEntry[];
    maxMessages?: number;
    /** Drop leading non-user messages when trimming. */
    trimToUserStart?: boolean;
    totalUsage?: AiTotalUsage;
};
export type AiChatStatus = 'idle' | 'loading' | 'streaming' | 'error';
/** Concurrency policy for overlapping `send*()`, `regenerate*()`, and `editMessage*()` calls in `AiChat`. @keywords chat concurrency queue abort */
export type AiChatConcurrency = 'reject' | 'abort-previous' | 'queue' | 'allow';
/** Lifecycle callbacks for headless `AiChat` state observation without UI coupling. @keywords chat callbacks hooks */
export type AiChatCallbacks = {
    onMessagesChange?: (messages: ModelMessage[], entries: AiMessageEntry[]) => void;
    onStatusChange?: (status: AiChatStatus) => void;
    onToolCall?: (toolCall: TypedToolCall<ToolSet>) => void;
    onToolResult?: (toolResult: TypedToolResult<ToolSet>) => void;
    onFinish?: (result: AiGenerateResult<unknown>) => void;
    onError?: (error: unknown) => void;
};
/** Payload sent to a custom HTTP/SSE backend proxy by `AiEndpoint`. @keywords endpoint proxy request */
export type AiEndpointRequestPayload = {
    model: string;
    stream: boolean;
    /** Serialized prompt messages in Vercel AI SDK v4 format. */
    prompt: unknown[];
    options?: Record<string, unknown>;
};
/** Normalized JSON response parsed from a custom HTTP backend endpoint. @keywords endpoint proxy response */
export type AiEndpointResponsePayload = {
    text: string;
    reasoning?: string;
    finishReason?: 'stop' | 'length' | 'content-filter' | 'tool-calls' | 'error' | 'other';
    usage?: {
        inputTokens?: number;
        outputTokens?: number;
        totalTokens?: number;
    };
};
/** Normalized streaming chunk parsed from a custom SSE backend endpoint. @keywords endpoint sse stream chunk */
export type AiEndpointStreamChunk = {
    type: 'text';
    text: string;
} | {
    type: 'reasoning';
    text: string;
} | {
    type: 'finish';
    finishReason?: 'stop' | 'length' | 'content-filter' | 'tool-calls' | 'error' | 'other';
    usage?: AiEndpointResponsePayload['usage'];
} | {
    type: 'error';
    error: unknown;
};
/** Config for browser-safe HTTP/SSE backend proxy provider (`aiProviderEndpoint` / `AiEndpoint`). @keywords endpoint proxy sse config */
export type AiEndpointOptions = {
    /** Backend URL (falls back to `AiConfigOptions.baseURL`). */
    endpoint?: string;
    /** HTTP method (defaults to `'POST'`). */
    method?: string;
    credentials?: RequestCredentials;
    headers?: Record<string, string>;
    fetch?: typeof fetch;
    buildBody?: (payload: AiEndpointRequestPayload) => unknown;
    parseResponse?: (data: unknown) => AiEndpointResponsePayload;
    parseSseEvent?: (data: string, event?: string) => AiEndpointStreamChunk | undefined;
};
/** Configuration options for `AiConfig` and provider initialization. @keywords config provider model */
export type AiConfigOptions = {
    /** Unique ID for provider instance caching. */
    id?: string;
    /** Provider name registered in `AiProviders`. */
    provider?: string;
    key?: string;
    model?: string;
    baseURL?: string;
    headers?: Record<string, string>;
    /** Image compression options (`true` for defaults, `false` to disable). */
    compress?: AiImageCompressOptions | boolean;
    /** Max retry attempts on generation failure (defaults to 0). */
    maxRetries?: number;
    timeoutMs?: number;
    /** Logger toggle or custom handler (`true` by default, `false` to disable). */
    logger?: AiLoggerOption;
    options?: AiCallOptions;
};
/** Configuration options for `AiBase` and `AiSingle` including initial tool settings. @keywords config tools */
export type AiBaseConfigOptions = AiConfigOptions & {
    tools?: ToolSet;
    toolChoice?: ToolChoice<ToolSet>;
    stopWhen?: AiStopWhen;
};
export type AiProviderSettings = {
    apiKey?: string;
    baseURL?: string;
    headers?: Record<string, string>;
};
/** Callable Vercel AI SDK provider factory returning a `LanguageModel` for a model ID. @keywords provider factory */
export type AiProviderFactory = (modelId: string) => LanguageModel;
/** Resolved provider client: provider factory or concrete `LanguageModel`. @keywords provider client */
export type AiProviderClient = AiProviderFactory | LanguageModel;
/** Lazy wrapper dynamically importing and creating a provider factory or `LanguageModel`. @keywords provider wrapper lazy */
export type AiProviderWrapper<TResult = AiProviderClient, TOptions extends AiConfigOptions = AiConfigOptions> = (options?: TOptions) => Promise<TResult> | TResult;
export type AiProviderMap = Record<string, AiProviderWrapper>;
export type AiGenerateStatus = 'success' | 'error' | 'aborted' | 'no-model';
/** Execution options for `AiRunner.generate()`. @keywords runner generate options */
export type AiRunnerGenerateOptions<TOutput = undefined> = {
    system?: string;
    tools?: AiToolCallParams;
    output?: OutputInterface<TOutput>;
    abortSignal?: AbortSignal;
    /** Terminate process on unrecoverable failure. */
    exitOnError?: boolean;
    /** Async hook executed once before the first request attempt. */
    onBeforeRequest?: () => Promise<void>;
};
/** Structured generation result returned by runner, single, and chat execution methods. @keywords generate result output usage */
export type AiGenerateResult<TOutput = undefined> = {
    status: AiGenerateStatus;
    /** `true` when `status === 'success'`. */
    completed: boolean;
    /** Generated text (empty string if aborted or failed). */
    text: string;
    /** Parsed structured output on schema generation success. */
    output?: TOutput;
    finishReason?: FinishReason;
    usage?: LanguageModelUsage;
    toolCalls?: Array<TypedToolCall<ToolSet>>;
    toolResults?: Array<TypedToolResult<ToolSet>>;
    /** Generated response messages across all steps, including tool call/result turns. */
    responseMessages?: ModelMessage[];
    error?: unknown;
};
/** Execution options for `AiRunner.generateStream()`. @keywords runner stream options */
export type AiRunnerStreamOptions = {
    system?: string;
    tools?: AiToolCallParams;
    abortSignal?: AbortSignal;
    /** Async hook executed before starting the stream. */
    onBeforeRequest?: () => Promise<void>;
    onStart?: () => void;
    onError?: (error: unknown) => void;
};
/** Configuration options for `AiChat` multi-turn client. @keywords chat config history concurrency */
export type AiChatConfigOptions = AiBaseConfigOptions & {
    messages?: ModelMessage[];
    /** Max stored messages in sliding history window. */
    maxMessages?: number;
    /** Drop leading non-user messages when trimming so history starts with a `'user'` turn. */
    trimToUserStart?: boolean;
    /** Overlapping request policy (defaults to `'reject'`). */
    concurrency?: AiChatConcurrency;
    /** Commit partial streamed text to history on abort (defaults to `false`). */
    commitPartialOnAbort?: boolean;
    callbacks?: AiChatCallbacks;
};