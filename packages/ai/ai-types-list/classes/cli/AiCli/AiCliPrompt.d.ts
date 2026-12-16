// md5:12cfe13992195515e08912205194f852 true
/** Serializes Vercel AI SDK v4 prompt messages into a plain text prompt string for CLI providers. @keywords prompt serializer cli ai sdk */
export declare class AiCliPrompt {
    /** Converts a LanguageModelV4Prompt message array into a formatted prompt string. @keywords format prompt messages text */
    toText(prompt: readonly AiCliPromptMessage[]): string;
}