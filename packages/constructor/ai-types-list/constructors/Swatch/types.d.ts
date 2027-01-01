// md5:29af268c8a68ccea4c45cb7bd5484d76 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Connected components required for the swatch component. @keywords swatch components */
export type SwatchComponents = IconComponentInclude & ImageComponentInclude;
/** Available events for the swatch component. @keywords swatch events emits */
export type SwatchEmits = ModelEmits<SwatchValue> & {
    /** Fires when the selected swatch value changes. @keywords swatch change event */
    change: [value: SwatchValue, data: SwatchEventData];
};
/** Public API exposed by the swatch component. @keywords swatch expose api */
export interface SwatchExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Returns the current selected value. @keywords get value */
    getValue: () => SwatchValue;
    /** Selects or toggles a swatch option by value. @keywords select value */
    select: (value: string | number) => SwatchValue;
    /** Clears the current selection. @keywords clear reset */
    clear: () => void;
}
/** Available slots for the swatch component. @keywords swatch slots */
export interface SwatchSlots {
    /** Extra content appended to the root. @keywords default slot */
    default?(): any;
    /** Custom group label slot. @keywords label slot */
    label?(): any;
    /** Custom swatch item content slot. @keywords item slot */
    item?(props: SwatchSlotData): any;
}
/** Available CSS classes for the swatch component. @keywords swatch classes */
export type SwatchClasses = {
    main: ConstrClass;
    header: string;
    label: string;
    selectedLabel: string;
    list: string;
    item: string;
    swatch: string;
    swatchSecondary: string;
    image: string;
    text: string;
    check: string;
    strike: string;
    caption: string;
};