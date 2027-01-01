// md5:4f2907dc9340d5e99f4f33eb06ae9ff9 true
import type { ConstrBind } from '@dxtmisha/functional';
import type { MapType } from '@dxtmisha/maps';
/** Display mode for map type control: dropdown menu or segmented buttons. @keywords map control mode menu buttons display */
export type MapControlMapTypeMode = 'menu' | 'buttons';
/** Localized map layer option. @keywords map layer option value label selected */
export type MapControlMapTypeOption = {
    readonly value: MapType;
    readonly label: string;
    readonly selected: boolean;
};
/** Component registry inclusion contract for MapControlMapType. @keywords map control component include registry */
export type MapControlMapTypeComponentInclude = {
    mapControlMapType?: object;
};
/** Props inclusion contract for MapControlMapType. @keywords map control props include attrs */
export type MapControlMapTypePropsInclude<MapControlMapType extends MapControlMapTypePropsBasic = MapControlMapTypePropsBasic> = {
    mapControlMapTypeAttrs?: ConstrBind<MapControlMapType>;
};