// md5:7bfd344d0b02f056036991242d157d0a true
import type { ConstrBind } from '@dxtmisha/functional';
import type { MapCoordinates, MapPlaceData } from '@dxtmisha/maps';
/** Slot context for MapControlSearch `#default` slot. @keywords MapControlSearch slot context search place coordinates disabled clear */
export type MapControlSearchSlotData = {
    /** Current search value. */
    readonly value: InputPlaceValue;
    /** Last resolved place snapshot. */
    readonly place?: MapPlaceData;
    /** Last resolved coordinates. */
    readonly coordinates?: MapCoordinates;
    /** Whether the control is disabled. */
    readonly disabled: boolean;
    /** Clears search input and removes the search marker. */
    readonly clear: () => void;
};
export type MapControlSearchComponentInclude = {
    mapControlSearch?: object;
};
export type MapControlSearchPropsInclude<MapControlSearch extends MapControlSearchPropsBasic = MapControlSearchPropsBasic> = {
    mapControlSearchAttrs?: ConstrBind<MapControlSearch>;
};