// md5:c3ac34d559d35216a6fe79fd8faa8f80 true
/** Stateful writer for Vercel AI SDK v4 ReadableStreamDefaultController encapsulating stream, reasoning, text, error, and finish block lifecycles @keywords ai stream writer, ReadableStreamDefaultController, vercel ai sdk */
export declare class AiStreamWriter {
    /** Binds writer to ReadableStreamDefaultController with optional text and reasoning block IDs @keywords constructor, stream controller, block id */
    constructor(controller: ReadableStreamDefaultController<AiCliStreamPart>, textBlockId?: string, reasoningBlockId?: string);
    /** Checks whether the stream has been closed @keywords isClosed, stream status */
    isClosed(): boolean;
    /** Checks whether a terminal finish event has already been emitted @keywords isFinished, stream status */
    isFinished(): boolean;
    /** Checks whether at least one text delta has been emitted @keywords hasEmittedText, text delta */
    hasEmittedText(): boolean;
    /** Closes the underlying stream controller if not already closed @keywords close, stream controller */
    close(): this;
    /** Closes any open reasoning or text blocks without closing the stream @keywords closeBlocks, reasoning block, text block */
    closeBlocks(): this;
    /** Emits an error stream part and optionally closes the stream controller @keywords error, stream error, close stream */
    error(error: unknown, closeStream?: boolean): this;
    /** Errors the underlying stream controller if not already closed @keywords fail, stream controller error */
    fail(error: unknown): this;
    /** Closes open blocks, emits terminal finish part once with reason and usage, and optionally closes stream @keywords finish, finishReason, usage, close stream */
    finish(finishReason?: AiCliGenerateResult['finishReason'], usage?: AiCliUsage, closeStream?: boolean): this;
    /** Marks writer as closed without invoking controller.close(), e.g. on consumer cancel @keywords markClosed, stream cancel */
    markClosed(): this;
    /** Emits a response-metadata part with model and optional response/session ID @keywords metadata, response-metadata, modelId */
    metadata(modelId: string, id?: string): this;
    /** Emits a reasoning delta chunk, opening a reasoning block if needed @keywords reasoning, reasoning-delta, reasoning block */
    reasoning(delta: string): this;
    /** Emits the initial stream-start part with empty warnings @keywords start, stream-start */
    start(): this;
    /** Emits a text delta chunk, closing any active reasoning block and opening a text block if needed @keywords text, text-delta, text block */
    text(delta: string): this;
}