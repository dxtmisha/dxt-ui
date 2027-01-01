// md5:3b9491301f54250cc50cba3b96575678 true
import type { ConstrClass } from '@dxtmisha/functional';
import type { MapCoordinates, MapPlaceData, PlaceSuggestion } from '@dxtmisha/maps';
export type MapControlSearchComponents = InputPlaceComponentInclude;
/** Available events for map search control. @keywords map search events select clear error */
export type MapControlSearchEmits = ModelEmits<InputPlaceValue> & ModelEmitsPlace & ModelEmitsCoordinates & {
    /** Fired when a place suggestion is selected. @keywords select place suggestion */
    select: [event: InputPlaceSelectEvent];
    /** Fired when search input is cleared. @keywords clear search input */
    clear: [];
    /** Fired when places service lookup fails. @keywords error places lookup */
    error: [event: InputPlaceErrorEvent];
};
/** Public methods exposed by map search control. @keywords map search expose api */
export interface MapControlSearchExpose {
    /** Clears search input and removes result marker. @keywords clear reset */
    clear: () => void;
    /** Focuses search input. @keywords focus input */
    focus: () => void;
    /** Blurs search input. @keywords blur input */
    blur: () => void;
    /** Runs immediate places autocomplete search. @keywords search autocomplete places */
    search: (query?: string) => Promise<PlaceSuggestion[]>;
    /** Returns last selected coordinates. @keywords coordinates get */
    getCoordinates: () => MapCoordinates | undefined;
    /** Returns last selected place data snapshot. @keywords place get */
    getPlace: () => MapPlaceData | undefined;
}
/** Slots for map search control. @keywords map search slots */
export interface MapControlSearchSlots {
    /** Custom search control presentation. @keywords slot default custom */
    default?(props: MapControlSearchSlotData): any;
}
/** Subclass classes for map search control. @keywords map search classes */
export type MapControlSearchClasses = {
    /** Root element classes. @keywords main root classes */
    main: ConstrClass;
    /** Input element classes. @keywords input classes */
    input: string;
};