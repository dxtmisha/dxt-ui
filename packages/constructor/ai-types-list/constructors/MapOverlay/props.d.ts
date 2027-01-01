// md5:c1fdbc053972f6bb0e2b6c0b8bf592e5 true
import type { MapCoordinates } from '@dxtmisha/maps';
type MapOverlayPropsToken = {};
/** Basic properties of the MapOverlay overlay component. @keywords MapOverlay overlay props */
export type MapOverlayPropsBasic = {
    /** Stable identifier of the overlay. @keywords id identifier */
    id?: string;
    /** Overlay geometry type ('polyline', 'polygon', or 'circle'). @keywords type geometry polyline polygon circle */
    type?: MapOverlayType;
    /** Ordered vertex coordinates for polyline or polygon. @keywords points coordinates polyline polygon */
    points?: readonly MapCoordinates[];
    /** Center coordinates for circle overlay. @keywords center coordinates circle */
    center?: MapCoordinates;
    /** Radius in meters for circle overlay. @keywords radius circle meters */
    radius?: number;
    /** Polyline stroke color. @keywords color stroke polyline */
    color?: string;
    /** Polyline stroke width in pixels. @keywords weight width pixels polyline */
    weight?: number;
    /** Polyline stroke opacity (0 to 1). @keywords opacity alpha polyline */
    opacity?: number;
    /** Draw polyline as dashed. @keywords dashed dash polyline */
    dashed?: boolean;
    /** Polygon or circle border stroke color. @keywords strokeColor border color polygon circle */
    strokeColor?: string;
    /** Polygon or circle border stroke width in pixels. @keywords strokeWeight border width polygon circle */
    strokeWeight?: number;
    /** Polygon or circle border opacity (0 to 1). @keywords strokeOpacity border alpha polygon circle */
    strokeOpacity?: number;
    /** Polygon or circle fill color. @keywords fillColor fill color polygon circle */
    fillColor?: string;
    /** Polygon or circle fill opacity (0 to 1). @keywords fillOpacity fill alpha polygon circle */
    fillOpacity?: number;
};
/** Incoming component properties type. @keywords MapOverlay props incoming */
export type MapOverlayProps = MapOverlayPropsBasic & MapOverlayPropsToken;
/** Default MapOverlay property values. @keywords MapOverlay defaults values */
export declare const defaultsMapOverlay: {
    type: string;
};