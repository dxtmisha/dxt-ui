// md5:80ee295c5f85c81a4a1936b2457eab38 true
import type { Ref, ShallowRef } from 'vue';
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
import type { MapCoordinates, MapPlaceData, PlaceAbstract, PlaceSuggestion } from '@dxtmisha/maps';
export type InputPlaceComponents = FieldComponentInclude & MenuComponentInclude;
/** Available events for the InputPlace component. @keywords events input-place select suggestions error */
export type InputPlaceEmits = FieldBasicEmits<InputPlaceValue> & ModelEmitsPlace & ModelEmitsCoordinates & {
    /** Emitted when a place is selected, providing the value and place objects. */
    select: [event: InputPlaceSelectEvent];
    /** Emitted when autocomplete suggestions are loaded. */
    suggestions: [items: PlaceSuggestion[], serverQuery: string];
    /** Emitted when places service lookup fails. */
    error: [event: InputPlaceErrorEvent];
};
/** Public expose API for the InputPlace component. @keywords expose place coordinates suggestions search */
export interface InputPlaceExpose extends FieldBasicExpose<InputPlaceValue>, ConstrExpose<HTMLElement, object> {
    /** Live selected place model reference. */
    placeModel: ShallowRef<PlaceAbstract<unknown> | undefined>;
    /** Serializable selected place data snapshot. */
    placeData: Ref<MapPlaceData | undefined>;
    /** Selected place coordinates. */
    coordinates: Ref<MapCoordinates | undefined>;
    /** Current autocomplete suggestions list. */
    suggestions: ShallowRef<PlaceSuggestion[]>;
    /** Whether a places service request is in flight. */
    loading: Ref<boolean>;
    /** Returns the current live place model. */
    getPlace: () => PlaceAbstract<unknown> | undefined;
    /** Returns the current serializable place data snapshot. */
    getPlaceData: () => MapPlaceData | undefined;
    /** Builds the server query combining hidden context with visible text. */
    getServerQuery: (query?: string) => string;
    /** Executes an immediate autocomplete search. */
    search: (query?: string) => Promise<PlaceSuggestion[]>;
}
export interface InputPlaceSlots extends FieldSlotsInclude {
}
/** Subclass class names for the InputPlace component. @keywords classes input-place */
export type InputPlaceClasses = {
    /** Root element classes. */
    main: ConstrClass;
    input: string;
    menu: string;
};