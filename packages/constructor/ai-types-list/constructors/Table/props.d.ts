// md5:c13e103f8407b41633449d6ea5c4d7d7 true
type TablePropsToken = {
    headerTop?: boolean;
    captionBottom?: boolean;
    bleed?: boolean;
};
/** Basic table properties. @keywords table props */
export type TablePropsBasic<TableItem extends TableItemPropsBasic = TableItemPropsBasic, TableHeaderItem extends TableHeaderItemPropsBasic = TableHeaderItemPropsBasic, TableRecord extends TableRecordPropsBasic<TableItem, TableHeaderItem> = TableRecordPropsBasic<TableItem, TableHeaderItem>> = CaptionProps & SearchPropsInclude<TableItem> & SortPropsInclude<TableItem> & PaginationPropsInclude<TableItem> & StickyScrollBottomPropsInclude & TableRecordPropsInclude<TableItem, TableRecord> & {
    /** Column index names. */
    columns?: string[];
    /** Column widths via colgroup (Table) or CSS Grid tracks (TableFlex). */
    columnsWidth?: Record<string, string | number>;
    /** Table header data. */
    header?: TableHeader<TableHeaderItem> | TableHeaders<TableHeaderItem>;
    /** Table footer data. */
    foot?: TableHeader<TableHeaderItem> | TableHeaders<TableHeaderItem>;
    /** Row records list. */
    list?: TableList<TableItem>;
    /** Row quantization step for virtual scroll window updates (default 6). */
    virtualChunkSize?: number;
    /** Initial row count for SSR and before first DOM measurement (default 40). */
    virtualInitialCount?: number;
    /** Minimum mounted rows after measuring browser heights (default 12). */
    virtualMinCount?: number;
    /** Vertical overscan buffer pixels above and below viewport (default 640). */
    virtualOverscan?: number;
    /** Row count threshold above which viewport virtualization activates (default 64). */
    virtualThreshold?: number;
};
/** Incoming table properties. @keywords table props */
export type TableProps = TablePropsBasic & TablePropsToken;
/** Default table property values. @keywords table defaults */
export declare const defaultsTable: {
    page: number;
    stickyScrollBottom: boolean;
};