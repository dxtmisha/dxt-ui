// md5:2701f2f90d3002de4deb74eec3611b5e true
/**
 * Returns the cached map SDK loader matching `MapConfig` or explicit `provider`/`countryCode` overrides; supports built-in and custom providers, invalidates on config change.
 * @keywords map loader, sdk, provider, config, cache, ssr, instantiate
 */
export declare function useMapLoader<Provider extends MapProviderName>(options: UseMapServiceOptions<Provider> & {
    readonly provider: Provider;
}): MapLoaderByProvider<Provider>;
/**
 * Returns the cached map SDK loader for the active `MapConfig` or provider/country overrides.
 * @keywords map loader, sdk, provider, config, cache, instantiate
 */
export declare function useMapLoader(options?: UseMapServiceOptions): MapLoaderAny;