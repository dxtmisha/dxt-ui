// md5:a49a31a65fc91fffed67b4680948a1ff true
/**
 * Returns a `MapGeolocation` instance wired to the active built-in or custom provider's `PlacesService` from `MapConfig` (or coordinates-only when `withPlacesService: false`); default instances are cached in `ServerStorage` (per SSR request, shared per browser session) and invalidated when `MapConfig` changes.
 * @keywords useMapGeolocation geolocation places provider MapConfig cache ServerStorage SSR
 */
export declare function useMapGeolocation(options: UseMapGeolocationOptions & {
    readonly withPlacesService: false;
}): MapGeolocation<unknown, PlaceAbstract<unknown>>;
/** Coordinates-only overload: returns a `MapGeolocation` without `PlacesService`. @keywords useMapGeolocation coordinates no places */
export declare function useMapGeolocation<Provider extends MapProviderName>(options: UseMapGeolocationOptions<Provider> & {
    readonly provider: Provider;
    readonly withPlacesService?: true;
}): MapGeolocationByProvider<Provider>;
/** Provider-specified overload: returns a `MapGeolocation` typed for the given built-in provider. @keywords useMapGeolocation provider typed places */
export declare function useMapGeolocation(options?: Omit<UseMapGeolocationOptions, 'withPlacesService'> & {
    readonly withPlacesService?: true;
}): MapGeolocationAny;
/** Default overload: returns a provider-agnostic `MapGeolocation`. @keywords useMapGeolocation default any */
export declare function useMapGeolocation(options?: UseMapGeolocationOptions): MapGeolocationAny;