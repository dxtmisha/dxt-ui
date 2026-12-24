// md5:866b5f8cb0664639e9ebcd93a21f7970 true
import type { ConstrBind } from '@dxtmisha/functional';
type PaginationPropsToken = {
    adaptive?: 'lineAlways';
    adaptiveMore?: 'lineAlways';
    adaptiveMorePrev?: 'lineAlways';
};
/** Pagination component properties with generic icon, button, and menu types. @keywords pagination props page rows navigation */
export type PaginationPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic, Menu extends MenuPropsBasic = MenuPropsBasic> = TextFirstPropsInclude & TextInfoPropsInclude & TextLastPropsInclude & TextMorePrevPropsInclude & TextMorePropsInclude & TextNextPropsInclude & TextPagePropsInclude & TextPaginationPropsInclude & TextPreviousPropsInclude & TextRowsPerPagePropsInclude & AreaPropsInclude & ModelProps<number | string, number> & {
    /** Current page. */
    'value'?: number | string;
    /** Total item count. */
    'count'?: number | string;
    /** Rows per page. */
    'rows'?: number | string;
    /** Options for rows-per-page selector. */
    'menuRows'?: number[];
    /** Number of visible page links. */
    'visible'?: number;
    /** Number of first/last page buttons. */
    'ends'?: number;
    /** Ellipsis separator text. */
    'ellipsis'?: string;
    /** Hide pagination when only one page exists. */
    'hideIfOne'?: boolean;
    /** Show page navigation buttons. */
    'showPagination'?: boolean;
    /** Show previous/next arrow buttons. */
    'showArrows'?: boolean;
    /** Show first/last page buttons. */
    'showFirstLast'?: boolean;
    /** Show first/last page numbers with ellipsis. */
    'showEnds'?: boolean;
    /** Show "Show more" button. */
    'showMore'?: boolean;
    /** Show "Show previous" button. */
    'showMorePrev'?: boolean;
    /** Show page range information. */
    'showInfo'?: boolean;
    /** Show rows-per-page label. */
    'showRowsPerPageLabel'?: boolean;
    /** Icon for down arrow. */
    'iconArrowDown'?: IconValue<Icon>;
    /** Icon for first page. */
    'iconArrowFirst'?: IconValue<Icon>;
    /** Icon for last page. */
    'iconArrowLast'?: IconValue<Icon>;
    /** Icon for left arrow. */
    'iconArrowLeft'?: IconValue<Icon>;
    /** Icon for right arrow. */
    'iconArrowRight'?: IconValue<Icon>;
    /** Custom button attributes. */
    'buttonAttrs'?: ConstrBind<Button>;
    /** Custom show-more button attributes. */
    'buttonMoreAttrs'?: ConstrBind<Button>;
    /** Custom show-previous button attributes. */
    'buttonMorePrevAttrs'?: ConstrBind<Button>;
    /** Custom menu button attributes. */
    'buttonMenuAttrs'?: ConstrBind<Button>;
    /** Custom menu attributes. */
    'menuAttrs'?: ConstrBind<Menu>;
    /** Model rows value. */
    'modelRows'?: number | string;
    /** Rows update handler. */
    'onUpdate:rows'?: ModelUpdateHandler<number>;
    /** Model rows update handler. */
    'onUpdate:modelRows'?: ModelUpdateHandler<number>;
};
/** Incoming pagination properties. */
export type PaginationProps = PaginationPropsBasic & PaginationPropsToken;
/** Default pagination property values. */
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