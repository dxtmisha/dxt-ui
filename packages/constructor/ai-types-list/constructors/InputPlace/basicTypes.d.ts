// md5:34e943aacbe031e74ae2368657c21cef true
import type { ConstrBind } from '@dxtmisha/functional';
import type { MapCoordinates, MapPlaceData, PlaceAbstract, PlaceSuggestion, PlaceType } from '@dxtmisha/maps';
export type InputPlaceValueMode = 'string' | 'object';
export type InputPlaceValue = string | MapPlaceData | undefined;
/** Enriched detail payload attached to Field input/change events @keywords InputPlace detail event payload place data suggestion coordinates placeType serverQuery */
export type InputPlaceDetail = {
    /** Live place instance providing typed getters */
    readonly place?: PlaceAbstract<unknown>;
    /** Serializable place snapshot */
    readonly data?: MapPlaceData;
    /** Selected autocomplete suggestion */
    readonly suggestion?: PlaceSuggestion;
    /** Selected place coordinates */
    readonly coordinates?: MapCoordinates;
    /** Active target place type */
    readonly placeType: PlaceType;
    /** Composed server query including hidden prefix */
    readonly serverQuery: string;
};
/** Event payload emitted when a place suggestion or resolved place is selected @keywords InputPlace select event payload place suggestion value placeType coordinates */
export type InputPlaceSelectEvent = {
    /** Specific string value extracted for the configured placeType */
    readonly value: string;
    /** Plain serializable snapshot of all place fields */
    readonly data: MapPlaceData;
    /** Live place model instance for invoking typed accessors */
    readonly place?: PlaceAbstract<unknown>;
    /** Autocomplete suggestion selected by the user */
    readonly suggestion?: PlaceSuggestion;
    /** Geographic coordinates of the selected place */
    readonly coordinates?: MapCoordinates;
    /** Active placeType for which the value was extracted */
    readonly placeType: PlaceType;
};
/** Error event payload emitted when autocomplete or details lookup fails @keywords InputPlace error event payload query serverQuery error */
export type InputPlaceErrorEvent = {
    /** Visible user query text */
    readonly query: string;
    /** Full server query including hidden context */
    readonly serverQuery: string;
    /** Original error instance */
    readonly error: unknown;
};
/** Component registry inclusion contract for InputPlace @keywords InputPlace component include registry */
export type InputPlaceComponentInclude = {
    /** InputPlace component */
    inputPlace?: object;
};
/** Properties inclusion contract for InputPlace @keywords InputPlace props include attrs additional attributes */
export type InputPlacePropsInclude<InputPlace extends InputPlacePropsBasic = InputPlacePropsBasic> = {
    /** Additional attributes passed to InputPlace */
    inputPlaceAttrs?: ConstrBind<InputPlace>;
};