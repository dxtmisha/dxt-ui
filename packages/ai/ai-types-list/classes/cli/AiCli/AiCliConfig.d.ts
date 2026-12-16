// md5:4680dc0a3669b4c0d127eabfb5a41078 true
/** Base configuration manager for CLI provider execution that extracts options and builds CLI argument vectors. @keywords cli config provider options args command */
export declare class AiCliConfig {
    /** Initializes CLI configuration from provider descriptor and options. @keywords constructor init cli config */
    constructor(descriptor: AiCliDescriptor, providerOptions?: AiCallOptions['providerOptions']);
    /** Returns a shallow copy of additional CLI arguments if set. @keywords args arguments getter */
    getArgs(): string[] | undefined;
    /** Returns the configured CLI executable command. @keywords command executable getter */
    getCommand(): string;
    /** Returns the configured working directory for the CLI process if set. @keywords cwd working directory getter */
    getCwd(): string | undefined;
    /** Returns a shallow copy of the CLI provider metadata descriptor. @keywords descriptor metadata getter */
    getDescriptor(): AiCliDescriptor;
    /** Returns a shallow copy of merged environment variables if configured. @keywords env environment variables getter */
    getEnv(): NodeJS.ProcessEnv | undefined;
    /** Returns the configured execution timeout in milliseconds if set. @keywords timeout milliseconds getter */
    getTimeoutMs(): number | undefined;
    /** Applies CLI configuration from provider options. @keywords set config provider options */
    set(providerOptions?: AiCallOptions['providerOptions']): this;
    /** Sets additional CLI arguments passed to the executable. @keywords set args arguments */
    setArgs(args?: unknown): this;
    /** Sets the CLI executable command, defaulting to `descriptor.defaultCommand` when empty. @keywords set command executable */
    setCommand(command?: unknown): this;
    /** Sets the working directory for spawning the CLI process, clearing it when empty. @keywords set cwd working directory */
    setCwd(cwd?: unknown): this;
    /** Sets custom environment variables merged with `process.env`. @keywords set env environment */
    setEnv(env?: unknown): this;
    /** Sets the execution timeout in milliseconds for positive finite values. @keywords set timeout milliseconds */
    setTimeoutMs(timeoutMs?: unknown): this;
    /** Resets all CLI configuration properties to default values. @keywords reset default config */
    reset(): this;
    /** Builds the CLI argument vector for invoking the executable. @keywords toArgs build arguments cli */
    toArgs(outputFormat: AiCliOutputFormat, modelId: string, promptText: string): string[];
}