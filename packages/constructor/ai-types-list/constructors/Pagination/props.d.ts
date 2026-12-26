// md5:29eef0b0c9e4f00d29475594b671ed10 true
import type { ConstrBind } from '@dxtmisha/functional';
type PaginationPropsToken = {
    adaptive?: 'lineAlways';
    adaptiveMore?: 'lineAlways';
    adaptiveMorePrev?: 'lineAlways';
};
/** Basic pagination properties. @keywords pagination props basic */
export type PaginationPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic, Menu extends MenuPropsBasic = MenuPropsBasic> = TextFirstPropsInclude & TextInfoPropsInclude & TextLastPropsInclude & TextMorePrevPropsInclude & TextMorePropsInclude & TextNextPropsInclude & TextPagePropsInclude & TextPaginationPropsInclude & TextPreviousPropsInclude & TextRowsPerPagePropsInclude & AreaPropsInclude & ModelProps<number | string, number> & {
    /** Current page. @keywords value page current */
    'value'?: number | string;
    /** Total item count. @keywords count total items */
    'count'?: number | string;
    /** Rows per page, 10 by default. @keywords rows per page */
    'rows'?: number | string;
    /** Row count options. @keywords menuRows options rows */
    'menuRows'?: number[];
    /** Number of visible page links. @keywords visible page links */
    'visible'?: number;
    /** Number of first/last page buttons. @keywords ends first last pages */
    'ends'?: number;
    /** Ellipsis separator text. @keywords ellipsis separator */
    'ellipsis'?: string;
    /** Hide pagination when only one page exists. @keywords hideIfOne single page */
    'hideIfOne'?: boolean;
    /** Show page navigation buttons. @keywords showPagination navigation */
    'showPagination'?: boolean;
    /** Show next and back buttons. @keywords showArrows next back */
    'showArrows'?: boolean;
    /** Show first and last page buttons. @keywords showFirstLast first last */
    'showFirstLast'?: boolean;
    /** Show first/last pages as numbers with ellipsis. @keywords showEnds numbers ellipsis */
    'showEnds'?: boolean;
    /** Show "Show more" button. @keywords showMore more */
    'showMore'?: boolean;
    /** Show "Show previous" button. @keywords showMorePrev previous */
    'showMorePrev'?: boolean;
    /** Show page range information. @keywords showInfo range info */
    'showInfo'?: boolean;
    /** Show rows-per-page label. @keywords showRowsPerPageLabel rows label */
    'showRowsPerPageLabel'?: boolean;
    /** Down arrow icon. @keywords iconArrowDown arrow down */
    'iconArrowDown'?: IconValue<Icon>;
    /** First arrow icon. @keywords iconArrowFirst first arrow */
    'iconArrowFirst'?: IconValue<Icon>;
    /** Last arrow icon. @keywords iconArrowLast last arrow */
    'iconArrowLast'?: IconValue<Icon>;
    /** Left arrow icon. @keywords iconArrowLeft left arrow */
    'iconArrowLeft'?: IconValue<Icon>;
    /** Right arrow icon. @keywords iconArrowRight right arrow */
    'iconArrowRight'?: IconValue<Icon>;
    /** Button component attributes. @keywords buttonAttrs button */
    'buttonAttrs'?: ConstrBind<Button>;
    /** More button component attributes. @keywords buttonMoreAttrs more button */
    'buttonMoreAttrs'?: ConstrBind<Button>;
    /** More previous button component attributes. @keywords buttonMorePrevAttrs more previous */
    'buttonMorePrevAttrs'?: ConstrBind<Button>;
    /** Menu button component attributes. @keywords buttonMenuAttrs menu button */
    'buttonMenuAttrs'?: ConstrBind<Button>;
    /** Menu component attributes. @keywords menuAttrs menu */
    'menuAttrs'?: ConstrBind<Menu>;
    /** Model rows prop. @keywords modelRows rows model */
    'modelRows'?: number | string;
    /** Update rows handler. @keywords onUpdate:rows rows update */
    'onUpdate:rows'?: ModelUpdateHandler<number>;
    /** Update model rows handler. @keywords onUpdate:modelRows modelRows update */
    'onUpdate:modelRows'?: ModelUpdateHandler<number>;
};
export type PaginationProps = PaginationPropsBasic & PaginationPropsToken;
/** Default pagination values. @keywords pagination defaults */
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