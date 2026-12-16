// md5:795c5a288a05bf029c035122104fb956 true
export type AiParsedDataUrl = {
    mime?: string;
    base64: string;
};
/** Parses a trimmed base64 data URL into its optional MIME type and raw base64 payload, or returns undefined if invalid or empty. @keywords data-url, base64, parse, mime */
export declare function parseAiDataUrl(value: string): AiParsedDataUrl | undefined;