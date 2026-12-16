// md5:d239ea856910a25891da05ab66b63b7c true
/** Partial token usage counts accepted by `toAiUsage`. @keywords token usage metrics input output */
export type AiUsageInput = {
    inputTotal?: number;
    inputNoCache?: number;
    inputCacheRead?: number;
    inputCacheWrite?: number;
    outputTotal?: number;
    outputText?: number;
    outputReasoning?: number;
};
/** Returns the numeric value when it is a finite number, otherwise `undefined`. @keywords finite number validation */
export declare function toFiniteNumber(value?: unknown): number | undefined;
/** Builds a normalized Vercel AI SDK v4 `LanguageModelV4Usage` (`AiCliUsage`) object from optional token metrics. @keywords ai usage tokens metrics normalize */
export declare function toAiUsage(metrics?: Readonly<AiUsageInput> | null): AiCliUsage;