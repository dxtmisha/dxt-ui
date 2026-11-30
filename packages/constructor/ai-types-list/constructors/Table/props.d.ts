// md5:e804cdef5996ec5ee4f3b26005d59613 true
type TablePropsToken = {
    headerTop?: boolean;
    captionBottom?: boolean;
    bleed?: boolean;
};

/** Basic table properties configuration. @keywords table, props, columns, header, list */
export type TablePropsBasic<TableItem extends TableItemPropsBasic = TableItemPropsBasic, TableHeaderItem extends TableHeaderItemPropsBasic = TableHeaderItemPropsBasic, TableRecord extends TableRecordPropsBasic<TableItem, TableHeaderItem> = TableRecordPropsBasic<TableItem, TableHeaderItem>> = CaptionProps & SearchPropsInclude<TableItem> & SortPropsInclude<TableItem> & PaginationPropsInclude<TableItem> & StickyScrollBottomPropsInclude & TableRecordPropsInclude<TableItem, TableRecord> & {
    /** Column index names */
    columns?: string[];
    /** Widths of columns via colgroup */
    columnsWidth?: Record<string, string | number>;
    /** Table header data */
    header?: TableHeader<TableHeaderItem> | TableHeaders<TableHeaderItem>;
    /** Table footer data */
    foot?: TableHeader<TableHeaderItem> | TableHeaders<TableHeaderItem>;
    /** List of row records */
    list?: TableList<TableItem>;
};

export type TableProps = TablePropsBasic & TablePropsToken;

/** Default values for table properties. @keywords defaults, table */
export declare const defaultsTable: {
    lazy: boolean;
    page: number;
    stickyScrollBottom: boolean;
};