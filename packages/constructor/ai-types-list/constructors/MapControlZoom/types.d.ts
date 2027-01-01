// md5:eb34ba5deb53cb2ca834b2a650eee631 true
import type { ConstrClass } from '@dxtmisha/functional';
export type MapControlZoomComponents = ButtonComponentInclude;
/** Available map zoom control events. @keywords map zoom control events emit zoomIn zoomOut */
export type MapControlZoomEmits = {
    /** Fires on zoom-in button click. */
    zoomIn: [
        zoom: number
    ];
    /** Fires on zoom-out button click. */
    zoomOut: [
        zoom: number
    ];
};
/** Exposed map zoom control methods. @keywords map zoom control expose zoomIn zoomOut */
export interface MapControlZoomExpose {
    /** Triggers zoom-in action. */
    zoomIn: () => void;
    /** Triggers zoom-out action. */
    zoomOut: () => void;
}
/** Available map zoom control slots. @keywords map zoom control slots zoomIn zoomOut level */
export interface MapControlZoomSlots {
    /** Custom zoom-in button content. */
    zoomIn?(props: {
        zoom: number;
        disabled: boolean;
    }): any;
    /** Custom zoom-out button content. */
    zoomOut?(props: {
        zoom: number;
        disabled: boolean;
    }): any;
    /** Custom zoom level indicator content. */
    level?(props: {
        zoom: number;
    }): any;
}
/** Map zoom control CSS classes. @keywords map zoom control classes main button level */
export type MapControlZoomClasses = {
    /** Root element classes. */
    main: ConstrClass;
    button: string;
    level: string;
};