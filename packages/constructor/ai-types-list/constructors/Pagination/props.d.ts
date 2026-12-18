// md5:cad4cbd4474a2e6d1ef20ac982b001c8 true
import type { ConstrBind } from '@dxtmisha/functional';
type PaginationPropsToken = {
    adaptive?: 'lineAlways';
    adaptiveMore?: 'lineAlways';
    adaptiveMorePrev?: 'lineAlways';
};
/** Basic properties for Pagination @keywords pagination, props */
export type PaginationPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic, Menu extends MenuPropsBasic = MenuPropsBasic> = TextFirstPropsInclude & TextInfoPropsInclude & TextLastPropsInclude & TextMorePrevPropsInclude & TextMorePropsInclude & TextNextPropsInclude & TextPagePropsInclude & TextPaginationPropsInclude & TextPreviousPropsInclude & TextRowsPerPagePropsInclude & AreaPropsInclude & ModelProps<number | string, number> & {
    /** Current page */
    'value'?: number | string;
    /** Total item count */
    'count'?: number | string;
    /** Rows per page */
    'rows'?: number | string;
    /** Options for rows per page selector */
    'menuRows'?: number[];
    /** Visible page links count */
    'visible'?: number;
    /** Buttons count for first and last pages */
    'ends'?: number;
    /** Ellipsis separator text */
    'ellipsis'?: string;
    /** Hide pagination when only one page exists */
    'hideIfOne'?: boolean;
    /** Show page navigation buttons */
    'showPagination'?: boolean;
    /** Show previous and next buttons */
    'showArrows'?: boolean;
    /** Show first and last page buttons */
    'showFirstLast'?: boolean;
    /** Show first and last page numbers with ellipsis */
    'showEnds'?: boolean;
    /** Show "Show more" button */
    'showMore'?: boolean;
    /** Show "Show previous" button */
    'showMorePrev'?: boolean;
    /** Show page range info */
    'showInfo'?: boolean;
    /** Show rows per page label */
    'showRowsPerPageLabel'?: boolean;
    /** Down arrow icon */
    'iconArrowDown'?: IconValue<Icon>;
    /** First page icon */
    'iconArrowFirst'?: IconValue<Icon>;
    /** Last page icon */
    'iconArrowLast'?: IconValue<Icon>;
    /** Left arrow icon */
    'iconArrowLeft'?: IconValue<Icon>;
    /** Right arrow icon */
    'iconArrowRight'?: IconValue<Icon>;
    /** Custom attributes for buttons */
    'buttonAttrs'?: ConstrBind<Button>;
    /** Custom attributes for "Show more" button */
    'buttonMoreAttrs'?: ConstrBind<Button>;
    /** Custom attributes for "Show previous" button */
    'buttonMorePrevAttrs'?: ConstrBind<Button>;
    /** Custom attributes for menu button */
    'buttonMenuAttrs'?: ConstrBind<Button>;
    /** Custom attributes for menu component */
    'menuAttrs'?: ConstrBind<Menu>;
    /** Model value for rows per page */
    'modelRows'?: number | string;
    /** Rows update handler */
    'onUpdate:rows'?: (value: number) => void;
    /** Model rows update handler */
    'onUpdate:modelRows'?: (value: number) => void;
};
export type PaginationProps = PaginationPropsBasic & PaginationPropsToken;
/** Default property values for Pagination @keywords pagination, defaults */
export declare const defaultsPagination: {
    value: number;
    visible: number;
    ends: number;
    ellipsis: string;
    hideIfOne: boolean;
    showPagination: boolean;
    showArrows: boolean;
    showFirstLast: boolean;
    showRowsPerPageLabel: boolean;
};