// md5:279e3c53d1cd298e5252853a0aef88ce true
type TableRecordPropsToken = {
    disabled?: boolean;
    selected?: boolean;
};
/** Properties for a table record, including row data, column indexes, header/footer flags, and layout options. @keywords table record props row data columns header footer */
export type TableRecordPropsBasic<TableItem extends TableItemPropsBasic = TableItemPropsBasic, TableHeaderItem extends TableHeaderItemPropsBasic = TableHeaderItemPropsBasic> = TableItemPropsInclude<TableItem> & {
    item?: Record<string, TableRecordValue<TableItem | TableHeaderItem> | any>;
    columns?: readonly string[];
    isHeader?: boolean;
    isFoot?: boolean;
    index?: string;
    lazy?: boolean;
    defaultHeight?: string | number;
};
export type TableRecordProps = TableRecordPropsBasic & TableRecordPropsToken;
/** Default values for table record properties. @keywords table record defaults */
export declare const defaultsTableRecord: {};
export {};