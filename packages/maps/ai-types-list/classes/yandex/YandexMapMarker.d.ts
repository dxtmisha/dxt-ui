// md5:70c63fc1156470877f361df8dcff186d true
/**
 * Yandex Maps JS API v3 marker implementation.
 * @keywords yandex maps marker v3 implementation
 */
export declare class YandexMapMarker extends MapMarkerAbstract<YandexMapInstance, YandexMarkerInstance> {
    /**
     * Creates a Yandex Maps v3 marker instance.
     * @keywords constructor marker yandex maps
     */
    constructor(sdk: YandexMapsSdk, id: string, map: YandexMapInstance, position: MapCoordinates, options?: MapMarkerOptions);
}