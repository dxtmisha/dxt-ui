// md5:309195c4f39257e7f6dd1b79dc2a0ef0 true
import type { ConstrClass } from '@dxtmisha/functional';
/** Components to connect for map control scale. @keywords mapControlScale components connections */
export type MapControlScaleComponents = {};
/** Available events for map control scale. @keywords mapControlScale emits events */
export type MapControlScaleEmits = {};
/** Exposed methods of map control scale. @keywords mapControlScale expose getScale */
export interface MapControlScaleExpose {
    /** Returns current computed scale bar metrics. @keywords scale bar metrics getScale */
    getScale: () => MapScaleBarResult;
}
/** Available slots for map control scale. @keywords mapControlScale slots label */
export interface MapControlScaleSlots {
    /** Custom scale bar label content. @keywords scale label slot content */
    default?(props: MapScaleBarResult): any;
}
/** Subclass names for map control scale. @keywords mapControlScale classes styling */
export type MapControlScaleClasses = {
    /** Root element classes. @keywords root element classes */
    main: ConstrClass;
    /** Scale bar element classes. @keywords bar element classes */
    bar: string;
    /** Scale label element classes. @keywords label element classes */
    label: string;
};