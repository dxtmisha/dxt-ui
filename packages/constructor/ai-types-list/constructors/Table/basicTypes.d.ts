// md5:e1080ebeb341240cd51116af6aa2b60f true
import type { ConstrStyles } from '@dxtmisha/functional';

/** Column element attributes for colgroup. @keywords table column col colgroup attributes */
export type TableColumnCol = {
    /** Column key identifier. */
    'key': string;
    /** Column inline styles. */
    'style'?: ConstrStyles;
    /** Column index data attribute. */
    'data-col': string;
};

/** Table header data map. @keywords table header record data */
export type TableHeader<TableHeaderItem extends TableHeaderItemPropsBasic = TableHeaderItemPropsBasic> = Record<string, TableRecordValue<TableHeaderItem>>;

/** Multiple table header rows. @keywords table headers rows */
export type TableHeaders<TableHeaderItem extends TableHeaderItemPropsBasic = TableHeaderItemPropsBasic> = TableHeader<TableHeaderItem>[];

/** List of row records. @keywords table list rows records */
export type TableList<TableItem extends TableItemPropsBasic = TableItemPropsBasic> = (Partial<Record<string, TableRecordValue<TableItem>>> | Record<string, any> | any)[];

/** How a sticky table row is held: browser CSS sticky, scroll-driven CSS animation, or script. @keywords sticky rows mode native timeline script */
export type TableStickyRowsMode = 'native' | 'timeline' | 'script';

/** Sticky table row held by TableStickyRows. @keywords sticky row item element start distance */
export type TableStickyRowItem = {
    /** Row element. */
    element: HTMLElement;
    /** Scroll distance after which the row starts to stick. */
    start: number;
    /** How far the row can move down. */
    distance: number;
};

/** Position role of a virtual scroll spacer inside the table items container. @keywords virtual spacer position top middle bottom */
export type TableVirtualSpacerPosition = 'top' | 'middle' | 'bottom';

/** Virtual spacer block representing collapsed offscreen rows with exact pixel height. @keywords virtual spacer block offscreen height */
export type TableVirtualSpacerBlock = {
    /** Discriminator type. */
    type: 'spacer';
    /** Stable VNode key. */
    key: string;
    /** Spacer position segment. */
    position: TableVirtualSpacerPosition;
    /** Calculated spacer height in pixels. */
    height: number;
};

/** Virtual row block representing an active or sticky row rendered in DOM. @keywords virtual row block index item */
export type TableVirtualRowBlock = {
    /** Discriminator type. */
    type: 'row';
    /** Source index inside the paginated list. */
    index: number;
    /** Row data record. */
    item: unknown;
};

/** Render block produced by TableVirtual for windowed row rendering. @keywords virtual block union spacer row */
export type TableVirtualBlock = TableVirtualSpacerBlock | TableVirtualRowBlock;

/** Snapshot of a visible row's viewport position for scroll anchoring across variable-height updates. @keywords virtual anchor scroll viewport position */
export type TableVirtualAnchor = {
    /** Top viewport boundary below sticky header and sticky rows when captured. */
    occludedTop?: number;
    /** Zero-based row index. */
    rowIndex: number;
    /** Client viewport top coordinate in pixels before DOM update. */
    top: number;
};