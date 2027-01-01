// md5:27e432772636f2e6120b576624b84667 true
/**
 * Returns the places/geocoding service matching the active `MapConfig` provider or an explicit override, supporting built-in and custom providers. Default instances are cached per provider in `ServerStorage` and invalidated when `MapConfig` changes.
 * @keywords useMapPlacesService places geocoding provider MapConfig ServerStorage cache
 */
export declare function useMapPlacesService<Provider extends MapProviderName>(options: UseMapPlacesServiceOptions<Provider> & {
    readonly provider: Provider;
}): MapPlacesServiceByProvider<Provider>;
/**
 * Returns the places/geocoding service for the active `MapConfig` provider or optional provider, country, rules, and error-center overrides.
 * @keywords useMapPlacesService places geocoding provider MapConfig cache
 */
export declare function useMapPlacesService(options?: UseMapPlacesServiceOptions): MapPlacesServiceAny;