// md5:16f638630145da3d14a89b787d2f430a true
import { type ErrorCenterInstance } from '@dxtmisha/functional-basic';
/** Requests the user's coordinates from browser geolocation, returning undefined when unavailable and optionally reporting errors. @keywords geolocation coordinates browser position request */
export declare function requestBrowserCoordinates(errorCenter?: ErrorCenterInstance, options?: PositionOptions): Promise<MapCoordinates | undefined>;