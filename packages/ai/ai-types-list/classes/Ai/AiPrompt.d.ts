// md5:15dc342ad4576eb1c773e029c19e73e3 true
/** Manages accumulated AI system prompt text. @keywords ai, prompt, system, builder */
export declare class AiPrompt {
    /** Returns accumulated prompt prefix. @keywords get, prompt, prefix */
    get(): string;
    /** Appends a new line to the accumulated prompt block. @keywords add, append, prompt */
    add(prompt: string): this;
    /** Clears entire accumulated prompt. @keywords reset, clear, prompt */
    reset(): this;
    /** Returns trimmed system prompt string or undefined when empty. @keywords system, prompt, trim */
    toSystem(): string | undefined;
}