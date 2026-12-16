// md5:6ff92a80a94b93c67c6e6bf96aa76d19 true
import { type ModelMessage } from 'ai';
type AiExecutionSignalContext = {
    signal?: AbortSignal;
    isCallerAborted: () => boolean;
    getCallerAbortSignal: () => AbortSignal | undefined;
    cleanup: () => void;
};
/** Executes text, structured, tool-calling, and streaming generation via Vercel AI SDK LanguageModel with hooks, retries, timeouts, usage tracking, and logging. @keywords ai-runner, generate, stream, language-model, vercel-ai-sdk */
export declare class AiRunner {
    /** Initializes runner with configuration, model manager, and diagnostic logger. @keywords constructor, init, config, model, logger */
    constructor(config: AiConfig, model: AiModel, logger: AiLogger);
    /** Returns a shallow copy of the most recent generation or stream result. @keywords last-result, state, metadata */
    getLastResult(): AiGenerateResult<unknown> | undefined;
    /** Returns a shallow copy of cumulative token usage across completed requests. @keywords total-usage, tokens, metrics */
    getTotalUsage(): AiTotalUsage;
    /** Restores or overwrites cumulative token usage statistics. @keywords set-usage, restore, tokens */
    setTotalUsage(usage?: Partial<AiTotalUsage>): this;
    /** Resets cumulative token usage statistics to zero. @keywords reset-usage, clear, tokens */
    resetTotalUsage(): this;
    /** Executes non-streaming generation via generateText() with retries, optional structured output, tools, timeout, and usage reporting. @keywords generate, generateText, structured-output, tools, non-streaming */
    generate<TOutput = undefined>(createMessages: () => ModelMessage[], options?: AiRunnerGenerateOptions<TOutput>): Promise<AiGenerateResult<TOutput>>;
    /** Executes streaming generation via streamText() and yields typed AiStreamEvent objects (text, reasoning, tool-call, tool-result, error, finish). @keywords generateFullStream, streamText, stream-events, reasoning, tools */
    generateFullStream(createMessages: () => ModelMessage[], options?: AiRunnerStreamOptions): AsyncGenerator<AiStreamEvent>;
    /** Executes streaming generation via streamText(), yields non-empty text chunks, forwards tools, and records final metadata. @keywords generateStream, streamText, text-stream, chunks */
    generateStream(createMessages: () => ModelMessage[], options?: AiRunnerStreamOptions): AsyncGenerator<string>;
}