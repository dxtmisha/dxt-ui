// md5:04e9a846ee2510a66910ddb5573c2b18 true
import type { ConstrClass } from '@dxtmisha/functional';
/** Components required for the map controls to work. @keywords mapControls components include */
export type MapControlsComponents = ButtonComponentInclude & MapControlZoomComponentInclude & MapControlGeolocationComponentInclude & MapControlMapTypeComponentInclude & MapControlScaleComponentInclude;
/** Available events of the map controls. @keywords mapControls emits events */
export type MapControlsEmits = {
    /** Fit-markers button click. @keywords mapControls fitMarkers event */
    fitMarkers: [];
    /** Fullscreen toggle button click. @keywords mapControls fullscreenToggle event */
    fullscreenToggle: [fullscreen: boolean];
};
export interface MapControlsExpose {
}
/** Available slots of the map controls. @keywords mapControls slots */
export interface MapControlsSlots {
    /** Custom composed map controls rendered inside the toolbar. @keywords mapControls default slot toolbar */
    default?(props: {
        disabled: boolean;
        isFullscreen: boolean;
    }): any;
}
/** Class names of the map controls subclasses. @keywords mapControls classes */
export type MapControlsClasses = {
    /** Root element classes. @keywords mapControls classes main root */
    main: ConstrClass;
    item: string;
    button: string;
};