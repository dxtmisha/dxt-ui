// md5:4276981b2fc0734e6b976af9afdb9934 true
type TableFlexRecordPropsToken = {
    disabled?: boolean;
    selected?: boolean;
};
/** Basic flex table record properties parameterized by item and header item types. @keywords table flex record props basic generic */
export type TableFlexRecordPropsBasic<TableItem extends TableFlexItemPropsBasic = TableFlexItemPropsBasic, TableHeaderItem extends TableFlexHeaderItemPropsBasic = TableFlexHeaderItemPropsBasic> = TableRecordPropsBasic<TableItem, TableHeaderItem>;
export type TableFlexRecordProps = TableFlexRecordPropsBasic & TableFlexRecordPropsToken;
/** Default values for TableFlexRecord properties. @keywords table flex record defaults */
export declare const defaultsTableFlexRecord: {
    lazy: boolean;
};