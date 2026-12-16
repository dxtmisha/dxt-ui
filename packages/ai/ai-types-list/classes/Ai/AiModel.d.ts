// md5:ddfa18789626c49c8d5bf51f9fe5a08b true
import type { LanguageModel } from 'ai';
/** Manages lazy Vercel AI SDK LanguageModel and provider factory resolution, caching, and invalidation on config changes. @keywords ai, model, language-model, lazy, cache, invalidate */
export declare class AiModel {
    /** Binds AiModel to AiConfig and AiLogger. @keywords constructor, config, logger */
    constructor(config: AiConfig, logger: AiLogger);
    /** Returns the currently initialized LanguageModel instance, if any. @keywords get, language-model, instance */
    get(): LanguageModel | undefined;
    /** Lazily initializes and returns the LanguageModel instance if not yet created. @keywords ensure, lazy, initialize, language-model */
    ensure(): Promise<LanguageModel | undefined>;
    /** Invalidates cached state by resetting the client and factory or switching the active model. @keywords invalidate, reset, cache, config */
    invalidate(resetClient?: boolean): void;
}