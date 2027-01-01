// md5:140ce560892b90c94c6bb7990b9423b7 true
import type { ConstrStyles, SearchItem } from '@dxtmisha/functional';
/** Table row item: cell props combined with arbitrary column keys. */
export type TableRowItem = TableItemPropsBasic & SearchItem;
/** Column element attributes for colgroup. */
export type TableColumnCol = {
    /** Column key. */
    'key': string;
    /** Inline column styles. */
    'style'?: ConstrStyles;
    /** Column index data attribute. */
    'data-col': string;
};
/** Table header data mapping column keys to values. @keywords table header data */
export type TableHeader<TableHeaderItem extends TableHeaderItemPropsBasic = TableHeaderItemPropsBasic> = Record<string, TableRecordValue<TableHeaderItem>>;
export type TableHeaders<TableHeaderItem extends TableHeaderItemPropsBasic = TableHeaderItemPropsBasic> = TableHeader<TableHeaderItem>[];
/** List of row records. @keywords table list rows records */
export type TableList<TableItem extends TableItemPropsBasic = TableItemPropsBasic> = (Partial<Record<string, TableRecordValue<TableItem>>> | Record<string, any> | any)[];
export type TableStickyRowsMode = 'native' | 'timeline' | 'script';
/** Sticky row tracked by TableStickyRows. @keywords table sticky row */
export type TableStickyRowItem = {
    /** Row DOM element. */
    element: HTMLElement;
    /** Scroll offset at which the row starts to stick. */
    start: number;
    /** Maximum downward shift distance. */
    distance: number;
};
export type TableVirtualSpacerPosition = 'top' | 'middle' | 'bottom';
/** Virtual spacer block representing collapsed offscreen rows with exact pixel height. @keywords table virtual spacer block */
export type TableVirtualSpacerBlock = {
    type: 'spacer';
    key: string;
    position: TableVirtualSpacerPosition;
    /** Spacer height in pixels. */
    height: number;
};
/** Virtual row block rendering an active or sticky row in the DOM. @keywords table virtual row block */
export type TableVirtualRowBlock = {
    type: 'row';
    /** Source index within the paginated list. */
    index: number;
    /** Row data record. */
    item: unknown;
};
/** Row range joined by rowspan cells mounted as a whole by virtualization. @keywords table virtual group rowspan */
export type TableVirtualGroup = {
    /** First row index. */
    start: number;
    /** Last row index. */
    end: number;
};
export type TableVirtualBlock = TableVirtualSpacerBlock | TableVirtualRowBlock;
/** Snapshot of a visible row viewport position for scroll anchoring across variable-height updates. @keywords table virtual anchor scroll */
export type TableVirtualAnchor = {
    /** Top viewport boundary below sticky header and rows at capture. */
    occludedTop?: number;
    /** Zero-based row index. */
    rowIndex: number;
    /** Viewport top coordinate in pixels before DOM update. */
    top: number;
};
/** Row totals for assistive technologies while only a window of rows renders. @keywords table aria rows accessibility */
export type TableAriaRows = {
    /** Total rows of all sections. */
    count: number;
    /** Header row count. */
    header: number;
    /** Data row count. */
    items: number;
};