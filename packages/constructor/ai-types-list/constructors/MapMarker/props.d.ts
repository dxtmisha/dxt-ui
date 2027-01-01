// md5:ae1e7b61a7cda5be1ece8123e380bbc6 true
import type { MapCoordinates, MapMarkerIcon } from '@dxtmisha/maps';
type MapMarkerPropsToken = {};
/** Basic properties of the MapMarker component @keywords map marker props coordinates icon title label */
export type MapMarkerPropsBasic = ModelPropsCoordinates<MapCoordinates | undefined> & {
    /** Stable identifier of the marker @keywords id identifier */
    id?: string;
    /** Tooltip or accessible title @keywords title tooltip */
    title?: string;
    /** Popup description text @keywords description popup */
    description?: string;
    /** Short text label rendered on the marker @keywords label text */
    label?: string;
    /** Custom marker icon configuration @keywords icon marker */
    icon?: MapMarkerIcon;
    /** Accent color of the default marker @keywords color accent */
    color?: string;
    /** Whether the marker can be dragged @keywords draggable drag */
    draggable?: boolean;
    /** Stacking order @keywords zIndex stacking */
    zIndex?: number;
    /** Whether to open the marker popup automatically @keywords openPopup popup */
    openPopup?: boolean;
};
export type MapMarkerProps = MapMarkerPropsBasic & MapMarkerPropsToken;
/** Default values for MapMarker properties @keywords defaults map marker draggable openPopup */
export declare const defaultsMapMarker: {
    draggable: boolean;
    openPopup: boolean;
};