// md5:9fb8172c1e4d94dea8185b6bd2566286 true
type TableRecordPropsToken = {
    disabled?: boolean;
    selected?: boolean;
};
/** Basic table record properties. @keywords table, record, row, props */
export type TableRecordPropsBasic<TableItem extends TableItemPropsBasic = TableItemPropsBasic, TableHeaderItem extends TableHeaderItemPropsBasic = TableHeaderItemPropsBasic> = TableItemPropsInclude<TableItem> & {
    item?: Record<string, TableRecordValue<TableItem | TableHeaderItem> | any>;
    columns?: readonly string[];
    isHeader?: boolean;
    isFoot?: boolean;
    index?: string;
};
export type TableRecordProps = TableRecordPropsBasic & TableRecordPropsToken;
export declare const defaultsTableRecord: {};