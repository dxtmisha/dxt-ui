// md5:b067c71ce7b266678f0349ca73e7072f true
import type { ConstrBind } from '@dxtmisha/functional';
/** Selected swatch value or values. @keywords swatch value selection */
export type SwatchValue = string | number | (string | number)[] | undefined;
/** Swatch option configuration. @keywords swatch option item */
export type SwatchItem = {
    value: string | number;
    /** Accessible/display label. */
    label: string;
    /** Primary CSS color. */
    color?: string;
    /** Secondary CSS color for two-tone swatches. */
    colorSecondary?: string;
    /** Texture or photo URL. */
    image?: string;
    /** Secondary caption below text swatch. */
    caption?: string;
    /** Disables option. */
    disabled?: boolean;
    /** Marks option out of stock with diagonal strike-through. */
    outOfStock?: boolean;
};
/** Payload emitted on swatch selection change. @keywords swatch event change selection */
export type SwatchEventData = {
    /** New model value. */
    value: SwatchValue;
    /** Activated swatch item. */
    item: SwatchItem;
    /** Whether activated item is now selected. */
    selected: boolean;
};
/** Context passed to swatch item slots. @keywords swatch slot context */
export type SwatchSlotData = {
    /** Current swatch item. */
    item: SwatchItem;
    /** Zero-based index. */
    index: number;
    /** Whether option is selected. */
    selected: boolean;
    /** Whether interaction is disabled. */
    disabled: boolean;
    /** Whether option is out of stock. */
    outOfStock: boolean;
    /** Selects or toggles this option. */
    select: () => void;
};
/** Component map for including the Swatch component. @keywords swatch component include map */
export type SwatchComponentInclude = {
    /** Swatch component configuration. */
    swatch?: object;
};
/** Props used to configure an embedded Swatch. @keywords swatch props include */
export type SwatchPropsInclude<Swatch extends SwatchPropsBasic = SwatchPropsBasic> = {
    /** Additional attributes for Swatch. */
    swatchAttrs?: ConstrBind<Swatch>;
};