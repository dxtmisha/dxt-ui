// md5:b789ae0fa807139c5434fb4c13200b5b true
import type { Ref } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';
export type MapControlGeolocationComponents = ButtonComponentInclude;
/** Available events for geolocation control. @keywords map geolocation events locate error */
export type MapControlGeolocationEmits = {
    /** User position located. */
    locate: [event: MapGeolocationEvent];
    /** Geolocation lookup error. */
    error: [event: MapErrorEvent];
};
/** Public expose API for geolocation control. @keywords map geolocation expose loading locate */
export interface MapControlGeolocationExpose {
    /** Whether geolocation lookup is running. */
    loading: Ref<boolean>;
    /** Triggers current user location lookup. */
    locate: () => Promise<MapGeolocationEvent | undefined>;
}
/** Available slots for geolocation control. @keywords map geolocation slots */
export interface MapControlGeolocationSlots {
    /** Custom button content. */
    default?(props: { loading: boolean; disabled: boolean; }): any;
}
/** CSS classes for geolocation control. @keywords map geolocation classes */
export type MapControlGeolocationClasses = {
    /** Root element classes. */
    main: ConstrClass;
    button: string;
};