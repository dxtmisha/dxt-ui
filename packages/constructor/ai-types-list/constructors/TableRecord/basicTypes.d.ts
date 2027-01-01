// md5:10a1ae2b124f257abc87fd964ec1ce5c true
import type { ConstrBind } from '@dxtmicha/functional';

export type TableRecordFootCellAttrs = {
    tag?: 'td';
    scope?: 'row';
};

/** Cell value in a table record row. @keywords table record value cell */
export type TableRecordValue<TableItem extends TableItemPropsBasic = TableItemPropsBasic> = string | number | ConstrBind<TableItem>;

/** Parameters for a table item slot. @keywords table record item slot props */
export type TableRecordItemSlotProps<Item = any, Value = any> = {
    /** Row data object. */
    item: Item;
    /** Unique rendering key. */
    key: string;
    /** Column index. */
    index: string;
    /** Cell value. */
    value: Value;
    /** Slot name. */
    slotsName: string;
    /** Class names of elements. */
    classes: {
        /** Label element class name. */
        label: string;
        /** Description element class name. */
        description: string;
    };
};

/** Function for a table item slot. @keywords table record item slot function */
export type TableRecordItemSlot<Item = any, Value = any> = (props: TableRecordItemSlotProps<Item, Value>) => any;

/** Collection of table item slots. @keywords table record item slots collection */
export type TableRecordItemSlots<Item = any, Value = any> = {
    [key: string]: TableRecordItemSlot<Item, Value> | undefined;
};

export type TableRecordComponentInclude = {
    tableRecord?: object;
};

/** Properties for nested table records. @keywords table record props include nested */
export type TableRecordPropsInclude<TableItem extends TableItemPropsBasic = TableItemPropsBasic, TableRecord extends TableRecordPropsBasic<TableItem> = TableRecordPropsBasic<TableItem>> = Omit<TableItemPropsInclude<TableItem>, 'disabled' | 'selected' | 'stickyTop'> & {
    /** Selected item identifier or list. */
    selected?: string | string[];
    /** List of keys/columns sticky to the top. */
    stickyTop?: string[];
    /** Field name for key identification. */
    keyValue?: string;
    /** Enable lazy loading for records. */
    lazy?: boolean;
    /** Default height for records. */
    defaultHeight?: string | number;
    /** Additional attributes for TableRecord component. */
    tableRecordAttrs?: ConstrBind<TableRecord>;
    /** Additional attributes for TableRecord row components. */
    tableRowAttrs?: Record<string, ConstrBind<TableRecord>>;
};