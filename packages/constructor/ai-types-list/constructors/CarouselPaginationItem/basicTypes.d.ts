// md5:e73f2de488ddf74e8e8e88e4004b6b22 true
/** Visual variant for a pagination item. @keywords carousel pagination item type bullet dot line */
export type CarouselPaginationItemType = 'bullet' | 'dot' | 'line';
/** Scale variant for a pagination item. @keywords carousel pagination item scale size */
export type CarouselPaginationItemScale = 'none' | 'xs' | 'sm' | 'md';
/** Describes a single pagination item in the list. @keywords carousel pagination item data value selected scale aria */
export type CarouselPaginationItemData = {
    /** 1-based slide index. @keywords value index */
    value: number;
    /** Whether the item is active. @keywords selected active */
    selected: boolean;
    /** Scale variant used for dynamic bullets. @keywords scale dynamic bullet */
    scale: CarouselPaginationItemScale;
    /** Total item count of the full set for ARIA setsize in dynamic window mode. @keywords aria setsize total count */
    setsize?: number;
    /** 1-based position in the full set for ARIA posinset in dynamic window mode. @keywords aria posinset position index */
    posinset?: number;
};
/** Properties passed to the default slot of CarouselPaginationItem. @keywords slot default props value selected */
export type CarouselPaginationItemSlotDefault = {
    /** Item value. @keywords value */
    value?: EventClickValue['value'];
    /** Whether the item is selected. @keywords selected active */
    selected: boolean;
};
/** Components required to render CarouselPaginationItem. @keywords carousel pagination item component include */
export type CarouselPaginationItemComponentInclude = {
    /** CarouselPaginationItem component. @keywords carousel pagination item component */
    carouselPaginationItem?: object;
};
/** Emits forwarded by CarouselPaginationItem. @keywords carousel pagination item emits click */
export type CarouselPaginationItemEmitsInclude = EventClickEmits;
/** Attributes applied to CarouselPaginationItem inside a parent component. @keywords carousel pagination item attrs props bind */
export type CarouselPaginationItemPropsInclude<CarouselPaginationItem extends CarouselPaginationItemPropsBasic = CarouselPaginationItemPropsBasic> = {
    /** Shared attributes applied to every pagination item. @keywords itemAttrs shared bind attrs */
    itemAttrs?: ConstrBind<CarouselPaginationItem>;
};