// md5:cfde2ed43ef7ecd5d3ee178249a3962e true
/** Creates a fresh interactive map view for the active provider in `MapConfig` (or an explicit `provider`/`countryCode` override), supporting built-in and custom providers; merges shared view defaults with call-site options and auto-supplies Google's configured `mapId`. @keywords useMapView map view provider google mapId countryCode factory */
export declare function useMapView<Provider extends MapProviderName>(element: HTMLElement | undefined, options: UseMapViewOptions<Provider> & {
    readonly provider: Provider;
}): MapViewByProvider<Provider>;
/** Creates an interactive map view using inferred/any provider typing. @keywords useMapView map view any provider overload */
export declare function useMapView(element?: HTMLElement, options?: UseMapViewOptions): MapViewAny;