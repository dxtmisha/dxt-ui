// md5:cccfb1dd5a9dbc3d8e7a5eab34a36f14 true
import type { ConstrClass } from '@dxtmisha/functional';
export type MapMarkerComponents = {};
/** Available events of the map marker. @keywords map marker events emits click drag */
export type MapMarkerEmits = ModelEmitsCoordinates & {
    /** Emitted when the marker is clicked. @keywords click marker event */
    click: [event: MapMarkerEvent];
    /** Emitted when dragging the marker completes. @keywords dragEnd drag marker event */
    dragEnd: [event: MapMarkerEvent];
};
/** Public API exposed by the map marker. @keywords map marker expose api */
export interface MapMarkerExpose {
    /** Returns the resolved marker identifier. @keywords getId marker id identifier */
    getId: () => string;
}
export interface MapMarkerSlots {}
/** CSS class map of the map marker. @keywords map marker classes styling */
export type MapMarkerClasses = {
    /** Root element classes. @keywords main root element classes */
    main: ConstrClass;
};