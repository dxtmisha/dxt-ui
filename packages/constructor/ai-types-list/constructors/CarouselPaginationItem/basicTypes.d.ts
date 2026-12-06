// md5:137a61ccb1fa1eb235d790865f93db1b true
import type { ConstrBind } from '@dxtmisha/functional';

export type CarouselPaginationItemType = 'bullet' | 'dot' | 'line';
export type CarouselPaginationItemScale = 'none' | 'xs' | 'sm' | 'md';

/** Data describing a single pagination item in a list. @keywords carousel, pagination, item, bullet */
export type CarouselPaginationItemData = {
    value: number;
    selected: boolean;
    scale: CarouselPaginationItemScale;
};

/** Scope properties passed to the default pagination item slot. @keywords carousel, pagination, item, slot */
export type CarouselPaginationItemSlotDefault = {
    value?: EventClickValue['value'];
    selected: boolean;
};

export type CarouselPaginationItemComponentInclude = {
    carouselPaginationItem?: object;
};

export type CarouselPaginationItemEmitsInclude = EventClickEmits;

/** Properties for configuring pagination item attributes inside a parent component. @keywords carousel, pagination, item, props */
export type CarouselPaginationItemPropsInclude<CarouselPaginationItem extends CarouselPaginationItemPropsBasic = CarouselPaginationItemPropsBasic> = {
    itemAttrs?: ConstrBind<CarouselPaginationItem>;
};