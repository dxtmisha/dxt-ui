// md5:053ea65c014c6f948ff2000f89d3f9b8 true
import type { ConstrBind, ConstrStyles } from '@dxtmisha/functional';
/** Values excluded from selection: a list of numbers or a predicate. @keywords clock dial disabled values exclusion predicate */
export type ClockDialDisabledValues = readonly number[] | ((value: number) => boolean);
/** Clock dial tick mark item data. @keywords clock dial mark tick label rotate section style value disabled */
export type ClockDialMarkItem = {
    /** Display label */
    name: string;
    /** Rotation angle CSS string */
    rotate: string;
    /** Inner section indicator for 24-hour mode */
    section: boolean;
    /** Inline custom CSS styles */
    style: ConstrStyles;
    /** Numeric value */
    value: number;
    /** Disabled state */
    disabled: boolean;
};
/** Clock dial mark slot payload. @keywords clock dial mark slot payload */
export type ClockDialMarkSlot = {
    /** Clock dial mark item configuration object */
    item: ClockDialMarkItem;
};
/** Event payload item for ClockDial. @keywords clock dial event payload clock item value */
export type ClockDialEventItem = {
    /** Clock type */
    clock?: ClockDialProps['type'];
    /** Selected clock mark item */
    item?: ClockDialMarkItem;
    /** Selected numeric value */
    value?: number;
};
/** ClockDial component inclusion configuration. @keywords clock dial component include */
export type ClockDialComponentInclude = {
    /** ClockDial component configuration */
    clockDial?: object;
};
/** Props for embedding ClockDial attributes inside another component. @keywords clock dial props include embed attrs bind */
export type ClockDialPropsInclude<ClockDial extends ClockDialProps = ClockDialProps> = {
    /** Bound attributes passed directly to the ClockDial component */
    clockDialAttrs?: ConstrBind<ClockDial>;
};