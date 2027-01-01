// md5:d7172f802f0e7d9a0984de6a361cfb9e true
import type { ConstrClass } from '@dxtmisha/functional';
import type { MapType } from '@dxtmisha/maps';

/** Components required for map type control. */
export type MapControlMapTypeComponents = ButtonComponentInclude & MenuComponentInclude;

/** Available events for map type control. */
export type MapControlMapTypeEmits = ModelEmitsMapType & {
    /** Fired when the active map layer type changes. @keywords change mapType layer */
    change: [mapType: MapType];
};

/** Exposed API for map type control. */
export interface MapControlMapTypeExpose {
    /** Returns the active map layer type. @keywords getMapType layer */
    getMapType: () => MapType;
    /** Sets the active map layer type. @keywords setMapType layer */
    setMapType: (mapType: MapType) => void;
}

/** Available slots for map type control. */
export interface MapControlMapTypeSlots {
    /** Custom trigger content in menu mode. @keywords trigger slot menu */
    trigger?(props: {
        mapType: MapType;
        label: string;
        disabled: boolean;
    }): any;
    /** Custom option label in buttons mode. @keywords option slot button */
    option?(props: MapControlMapTypeOption): any;
}

/** CSS classes for map type control. */
export type MapControlMapTypeClasses = {
    /** Root element classes. */
    main: ConstrClass;
    button: string;
    menu: string;
    group: string;
};