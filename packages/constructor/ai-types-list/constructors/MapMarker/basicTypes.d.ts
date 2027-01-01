// md5:be14a8839dc6a1ce916212fb3dfe741e true
import type { ConstrBind } from '@dxtmisha/functional';

/** Component inclusion contract with an optional `mapMarker` entry. @keywords mapMarker component include registry */
export type MapMarkerComponentInclude = {
    mapMarker?: object;
};

/** Props inclusion contract carrying additional attributes bound to `MapMarker`. @keywords mapMarkerAttrs props include attrs bind */
export type MapMarkerPropsInclude<MapMarker extends MapMarkerPropsBasic = MapMarkerPropsBasic> = {
    mapMarkerAttrs?: ConstrBind<MapMarker>;
};