// md5:885487a203122ad67f2407f9ea5a6592 true
/** Parses JSON/text responses and SSE event frames from an AiEndpoint backend. @keywords AiEndpoint, parser, SSE, JSON, response */
export declare class AiEndpointParser {
    /** Initializes parser with optional custom response and SSE parsing hooks. @keywords constructor, parseResponse, parseSseEvent */
    constructor(options?: Pick<AiEndpointOptions, 'parseResponse' | 'parseSseEvent'>);
    /** Parses a non-streaming JSON or text response body into a normalized payload. @keywords parse, response, JSON, payload, generate */
    parseGeneratePayload(data: unknown): AiEndpointResponsePayload;
    /** Parses a single SSE data payload and optional event name into a stream chunk. @keywords SSE, chunk, stream, parse, event */
    parseSseChunk(data: string, event?: string): AiEndpointStreamChunk | undefined;
    /** Parses a raw SSE frame (event/data lines) into a stream chunk per WHATWG spec. @keywords SSE, frame, WHATWG, stream, parse */
    parseSseFrame(frame: string): AiEndpointStreamChunk | undefined;
    /** Converts simplified endpoint token counts to Vercel AI SDK v4 usage metrics. @keywords usage, tokens, LanguageModelV4Usage, AiCliUsage, metrics */
    toSdkUsage(usage?: AiEndpointResponsePayload['usage']): AiCliUsage;
}