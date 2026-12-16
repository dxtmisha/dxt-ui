// md5:4a31509a5d8b78842e657ba155bb78ad true
/** Static registry for lazy Vercel AI SDK provider wrappers and cached client resolution @keywords ai, providers, registry, wrapper, vercel, sdk */
export declare class AiProviders {
    /** Checks if a provider wrapper is registered by name @keywords provider, has, exists, check */
    static has(name: string): boolean;
    /** Retrieves a registered provider wrapper function by name @keywords provider, get, wrapper */
    static get(name: string): AiProviderWrapper | undefined;
    /** Returns a shallow copy of all registered provider wrappers @keywords providers, getAll, map */
    static getAll(): AiProviderMap;
    /** Returns an array of all registered provider names @keywords providers, names, keys, list */
    static getNames(): string[];
    /** Registers or replaces a provider wrapper function under a name @keywords provider, add, register, chain */
    static add(name: string, wrapper: AiProviderWrapper): typeof AiProviders;
    /** Registers multiple provider wrapper functions from a record @keywords providers, addList, batch, register */
    static addList(wrappers: AiProviderMap): typeof AiProviders;
    /** Removes a registered provider wrapper by name @keywords provider, remove, delete, unregister */
    static remove(name: string): typeof AiProviders;
    /** Clears all registered provider wrappers and cached client instances @keywords providers, reset, clear, cache */
    static reset(): typeof AiProviders;
    /** Resolves and caches a provider client instance from connection config @keywords provider, resolve, client, cache, instance */
    static resolve(config: AiConfigOptions): Promise<AiProviderClient | undefined>;
}