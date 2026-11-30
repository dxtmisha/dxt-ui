// md5:3af5cb2db83331378fae0dbd6bf293ac true
import type { ConstrBind } from '@dxtmisha/functional';

type PaginationPropsToken = {
    adaptive?: 'lineAlways';
    adaptiveMore?: 'lineAlways';
    adaptiveMorePrev?: 'lineAlways';
};

/** Basic properties for Pagination component. @keywords pagination, props */
export type PaginationPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic, Menu extends MenuPropsBasic = MenuPropsBasic> = TextFirstPropsInclude & TextInfoPropsInclude & TextLastPropsInclude & TextMorePrevPropsInclude & TextMorePropsInclude & TextNextPropsInclude & TextPagePropsInclude & TextPaginationPropsInclude & TextPreviousPropsInclude & TextRowsPerPagePropsInclude & AreaPropsInclude & ModelProps<number | string> & {
    /** Current page. */
    value?: number | string;
    /** Total item count. */
    count?: number | string;
    /** Number of rows per page. */
    rows?: number | string;
    /** Option list for rows count select. */
    menuRows?: number[];
    /** Number of visible page links. */
    visible?: number;
    /** Number of buttons for the first and last pages. */
    ends?: number;
    /** Ellipsis text separator. */
    ellipsis?: string;
    /** Whether to hide pagination if only one page exists. */
    hideIfOne?: boolean;
    /** Whether to show the page navigation buttons. */
    showPagination?: boolean;
    /** Whether to show next and back buttons. */
    showArrows?: boolean;
    /** Whether to show first and last page buttons. */
    showFirstLast?: boolean;
    /** Whether to show first and last page buttons with ellipsis. */
    showEnds?: boolean;
    /** Whether to show "Show more" button. */
    showMore?: boolean;
    /** Whether to show "Show previous" button. */
    showMorePrev?: boolean;
    /** Whether to show page range information. */
    showInfo?: boolean;
    /** Whether to show rows per page label. */
    showRowsPerPageLabel?: boolean;
    /** Icon for down arrow. */
    iconArrowDown?: IconValue<Icon>;
    /** Icon for the first arrow. */
    iconArrowFirst?: IconValue<Icon>;
    /** Icon for the last arrow. */
    iconArrowLast?: IconValue<Icon>;
    /** Icon for the left arrow. */
    iconArrowLeft?: IconValue<Icon>;
    /** Icon for the right arrow. */
    iconArrowRight?: IconValue<Icon>;
    /** Custom attributes for button components. */
    buttonAttrs?: ConstrBind<Button>;
    /** Custom attributes for "Show more" button component. */
    buttonMoreAttrs?: ConstrBind<Button>;
    /** Custom attributes for "Show previous" button component. */
    buttonMorePrevAttrs?: ConstrBind<Button>;
    /** Custom attributes for menu button component. */
    buttonMenuAttrs?: ConstrBind<Button>;
    /** Custom attributes for menu component. */
    menuAttrs?: ConstrBind<Menu>;
    /** Model rows prop. */
    modelRows?: number | string;
    /** Update rows handler. */
    'onUpdate:rows'?: (value: number | string) => void;
    /** Update model rows handler. */
    'onUpdate:modelRows'?: (value: number | string) => void;
};

/** Incoming properties for Pagination component. @keywords pagination, props */
export type PaginationProps = PaginationPropsBasic & PaginationPropsToken;

/** Default property values for pagination. @keywords pagination, defaults */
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