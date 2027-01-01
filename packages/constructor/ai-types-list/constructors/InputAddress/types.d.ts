// md5:88d68dc825d41c8b9f7bdbcc63df01e6 true
import type { ComputedRef } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';

/** Components required for InputAddress. @keywords InputAddress components dependencies */
export type InputAddressComponents = InputPlaceComponents & ButtonComponentInclude;

/** Events emitted by InputAddress. @keywords InputAddress events emits */
export type InputAddressEmits = InputPlaceEmits & {
    /** Fired when current user address/coordinates are resolved via geolocation. @keywords InputAddress locate geolocation event */
    locate: [event: MapGeolocationEvent];
};

/** Public properties exposed by InputAddress. @keywords InputAddress expose API */
export interface InputAddressExpose extends InputPlaceExpose {
    /** Whether current-location lookup is running. @keywords InputAddress locating geolocation status */
    locating: ComputedRef<boolean>;
    /** Resolves current user location and reverse-geocodes it to an address. @keywords InputAddress locate geolocation address */
    locate: () => Promise<MapGeolocationEvent | undefined>;
}

/** Slots available in InputAddress. @keywords InputAddress slots */
export interface InputAddressSlots extends InputPlaceSlots {}

/** CSS classes for InputAddress. @keywords InputAddress classes styling */
export type InputAddressClasses = {
    /** Root element classes. @keywords InputAddress root class */
    main: ConstrClass;
    input: string;
    menu: string;
    geolocation: string;
};