// md5:42494bd07db16c5e552fa77467e71e25 true
import { type ErrorCenterInstance } from '@dxtmisha/functional-basic';
/** Interactive Yandex Maps v3 view. @keywords yandex map view interactive maps */
export declare class YandexMapView extends MapViewAbstract<YandexMapInstance, YandexMapMarker> {
    /** Creates a Yandex Maps view with optional container element, view options, and error reporting instance. @keywords constructor create yandex map view */
    constructor(loader: YandexMapLoader, element?: HTMLElement, options?: MapViewOptions, errorCenter?: ErrorCenterInstance);
}