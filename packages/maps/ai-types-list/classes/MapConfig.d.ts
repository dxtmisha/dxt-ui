// md5:ea2d52dec8138e12ee6ab73c5ef822ac true
/** Default map provider used when no provider or fallback is configured. @keywords default provider map fallback */
export declare const DEFAULT_MAP_PROVIDER: MapProvider;
/** Global static configuration store: provider selection (single provider or country map with `default`), per-provider options, custom provider definitions, loader/view defaults, place rules, and error center; resolves the active provider from `Geo.getCountry()` with SSR request isolation. @keywords config global static provider country options loader view rules errorCenter */
export declare class MapConfig {
    /** Protected constructor for the static configuration class. @keywords constructor static config */
    protected constructor();
    /** Checks whether a value is a built-in `MapProvider` identifier. @keywords guard builtin provider type check */
    static isBuiltInProvider(value: unknown): value is MapProvider;
    /** Checks whether the library has been configured via `initMaps` or any `MapConfig` setter. @keywords configured state check */
    static isConfigured(): boolean;
    /** Checks whether a value is the name of a currently registered custom provider. @keywords custom provider registered check */
    static isCustomProvider(value: unknown): boolean;
    /** Type guard checking whether a value implements `PlaceRulesContract`, including `PlaceRules` instances and subclasses. @keywords guard place rules contract type check */
    static isPlaceRulesContract<Place extends PlaceAbstract<unknown> = PlaceAbstract<unknown>>(value: unknown): value is PlaceRulesContract<Place>;
    /** Type guard checking whether a value is a built-in or registered custom provider. @keywords guard provider valid type check */
    static isProvider(value: unknown): value is MapProviderName;
    /** Checks whether a custom provider definition is registered under the given name. @keywords custom provider exists registry */
    static hasCustomProvider(name: string): boolean;
    /** Checks whether a loader factory is available for the provider (built-in or custom `createLoader`). @keywords loader factory availability check */
    static hasLoaderFactory(provider: MapProviderName): boolean;
    /** Checks whether provider-specific options are stored for the provider. @keywords provider options exists check */
    static hasProviderOptions(provider: MapProviderName): boolean;
    /** Checks whether place normalization rules or a custom `PlaceRules` instance are configured. @keywords rules configured check */
    static hasRules(): boolean;
    /** Returns a defensive snapshot of the current maps configuration. @keywords get config snapshot copy */
    static get(): MapsInitOptions;
    /** Returns a defensive copy of a registered custom provider definition by name. @keywords get custom provider definition copy */
    static getCustomProvider(name: string): MapCustomProviderDefinition | undefined;
    /** Returns the names of all registered custom providers. @keywords custom provider names list */
    static getCustomProviderNames(): string[];
    /** Returns a defensive copy of all registered custom provider definitions. @keywords custom providers registry copy */
    static getCustomProviders(): MapCustomProvidersRegistry;
    /** Returns the configured `ErrorCenterInstance` or the request-isolated `ErrorCenter.getItem()`. @keywords error center instance get */
    static getErrorCenter(): ErrorCenterInstance;
    /** Returns merged loader options (`loaderOptions` + custom definition options + `providers[provider]`) for the provider, defaulting `apiKey` to `''` for built-in key-requiring providers. @keywords loader options merged provider apiKey */
    static getLoaderOptions<Provider extends BuiltInMapProviderName>(provider: Provider): MapLoaderOptionsMap[Provider];
    /** Returns merged loader options for the active provider. @keywords loader options active provider merged */
    static getLoaderOptions(provider?: MapProviderName): CustomMapProviderOptions;
    /** Returns the custom `PlaceRules` instance or builds one from stored rule sets; `undefined` when neither is configured. @keywords place rules instance get */
    static getPlaceRules<RawPlace = unknown, Place extends PlaceAbstract<RawPlace> = PlaceAbstract<RawPlace>>(): PlaceRulesContract<Place> | undefined;
    /** Resolves the active provider id for a country code or `Geo.getCountry()`: single provider, country map lookup, `default`, then `DEFAULT_MAP_PROVIDER`. @keywords resolve active provider country fallback */
    static getProvider(countryCode?: string): MapProviderName;
    /** Returns a defensive copy of stored options for the provider (merging custom provider options with `providers[provider]`). @keywords provider options get copy */
    static getProviderOptions<Provider extends BuiltInMapProviderName>(provider: Provider): MapProviderOptionsMap[Provider] | undefined;
    /** Returns a defensive copy of stored options for the provider. @keywords provider options custom get copy */
    static getProviderOptions(provider: MapProviderName): CustomMapProviderOptions | undefined;
    /** Returns a defensive copy of the raw stored provider selection (single provider or country map). @keywords provider selection raw get */
    static getProviderSelection(): MapProviderSelection | undefined;
    /** Returns the monotonic configuration revision used by hooks to invalidate cached instances. @keywords revision config cache invalidation */
    static getRevision(): number;
    /** Returns a defensive copy of the declarative place rule sets, extracted from a custom `PlaceRules` instance when registered. @keywords place rule sets get copy */
    static getRules(): readonly PlaceRuleSet<PlaceAbstract<unknown>>[];
    /** Returns a defensive copy of the shared default map view options. @keywords view options default get */
    static getViewOptions(): MapViewOptions | undefined;
    /** Atomically validates and replaces the whole configuration, validating `customProviders` first; on failure the previous configuration stays intact. @keywords set config atomic replace validate */
    static set(options?: MapsInitOptions): typeof MapConfig;
    /** Replaces all registered custom map provider definitions. @keywords set custom providers replace registry */
    static setCustomProviders(customProviders?: MapCustomProvidersRegistry): typeof MapConfig;
    /** Sets or clears the custom `ErrorCenterInstance`. @keywords set error center instance */
    static setErrorCenter(errorCenter?: ErrorCenterInstance): typeof MapConfig;
    /** Sets or clears the shared base loader options applied to all providers. @keywords set loader options base */
    static setLoaderOptions(options?: MapLoaderOptions): typeof MapConfig;
    /** Sets the active provider selection (single provider id or country-to-provider map). @keywords set provider selection country map */
    static setProvider(provider?: MapProviderSelection): typeof MapConfig;
    /** Adds or updates a provider mapping for a country code (or `'default'`), preserving a previously set single provider as `'default'`. @keywords set provider country mapping override */
    static setProviderByCountry(countryCode: string, provider: MapProviderName): typeof MapConfig;
    /** Sets or clears connection options for a single built-in or custom provider. @keywords set provider options connection */
    static setProviderOptions<Provider extends MapProviderName>(provider: Provider, options?: MapProviderOptionsByProvider<Provider>): typeof MapConfig;
    /** Replaces all stored per-provider connection options. @keywords set providers options replace */
    static setProviders(providers?: MapProvidersOptions): typeof MapConfig;
    /** Sets place normalization rules from a `PlaceRules` instance, a single `PlaceRuleSet`, an array of rule sets, or clears them with `undefined`. @keywords set rules place normalization */
    static setRules(rules?: MapPlaceRulesInput): typeof MapConfig;
    /** Sets or clears the shared default map view options merged into `useMapView`. @keywords set view options default map */
    static setViewOptions(options?: MapViewOptions): typeof MapConfig;
    /** Registers or replaces a single custom provider definition (may override built-in provider factories). @keywords add custom provider register override */
    static addCustomProvider(name: string, definition: MapCustomProviderDefinition): typeof MapConfig;
    /** Registers or replaces multiple custom provider definitions atomically. @keywords add custom providers register batch */
    static addCustomProviders(customProviders: MapCustomProvidersRegistry): typeof MapConfig;
    /** Appends a `PlaceRule` to the rule set of `userCountryCode` (or `'default'`/`'*'`), creating it if missing; replaces a custom `PlaceRules` subclass with merged declarative rules. @keywords add rule place country */
    static addRule(userCountryCode: string, rule: PlaceRule<PlaceAbstract<unknown>>): typeof MapConfig;
    /** Merges one or more `PlaceRuleSet` definitions (or rule sets from a `PlaceRules` instance) into stored rules by `userCountryCode`; replaces a custom `PlaceRules` subclass. @keywords add rules merge place country */
    static addRules(rules: MapPlaceRulesInput): typeof MapConfig;
    /** Unregisters a custom provider definition by name. @keywords remove custom provider unregister */
    static removeCustomProvider(name: string): typeof MapConfig;
    /** Removes a country override (or `'default'`) from the country-to-provider map; no-op when absent. @keywords remove provider country override */
    static removeProviderByCountry(countryCode: string): typeof MapConfig;
    /** Removes all place rules for `userCountryCode` (or `'default'`/`'*'`); replaces a custom `PlaceRules` subclass with remaining declarative rules. @keywords remove rules country place */
    static removeRulesByCountry(userCountryCode: string): typeof MapConfig;
    /** Resets all configuration (including custom providers) to uninitialized defaults and invalidates service caches. @keywords reset clear config caches */
    static reset(): typeof MapConfig;
    /** Validates a provider identifier against built-in and custom providers, reporting and throwing `ErrorCenterError` (`group: 'maps'`, `code: 'invalidProvider'`) on unknown values. @keywords normalize provider validate error */
    static normalizeProvider(provider: MapProviderName, errorCenter?: ErrorCenterInstance): MapProviderName;
}