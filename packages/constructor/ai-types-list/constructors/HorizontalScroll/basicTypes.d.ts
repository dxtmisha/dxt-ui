// md5:7f64c6dd150b02d1ed6ffa42322ab432 true
import type { ConstrBind } from '@dxtmisha/functional';

/** Horizontal scroll control item configuration @keywords horizontal, scroll, control, item */
export type HorizontalScrollControlItem = {
    /** CSS class for the item */
    classItem: string;
    /** CSS class for the selected item */
    classItemSelected: string;
    /** Binds for the scroll controller */
    binds: {
        /** CSS class for the binding */
        class: string;
    };
};

/** Horizontal scroll component include configuration @keywords horizontal, scroll, component, include */
export type HorizontalScrollComponentInclude = {
    /** Horizontal scroll component configuration */
    horizontalScroll?: object;
};

/** Horizontal scroll properties include configuration @keywords horizontal, scroll, props, include */
export type HorizontalScrollPropsInclude<HorizontalScroll extends HorizontalScrollPropsBasic = HorizontalScrollPropsBasic> = {
    /** Whether the scroll area is flush with the edges */
    horizontalScrollBleed?: boolean;
    /** Alignment of the horizontal scroll */
    horizontalScrollAlign?: 'block' | 'left';
    /** Additional attributes for the horizontal scroll */
    horizontalScrollAttrs?: ConstrBind<HorizontalScroll>;
};