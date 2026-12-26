// md5:f4a0d5cb2d66529476dd9b4f0b0c81ff true
type TableItemPropsToken = {
    disabled?: boolean;
    selected?: boolean;
    align?: 'left' | 'center' | 'right';
    alignVertical?: 'top' | 'center' | 'bottom';
    dividerX?: boolean;
    dividerY?: boolean;
    labelClamp?: boolean;
    stickyTop?: boolean;
    stickyLeft?: boolean;
};
/** Basic properties of the TableItem component. @keywords TableItem table cell props basic */
export type TableItemPropsBasic = LabelProps & DescriptionProps & SkeletonPropsInclude & {
    /** Cell value rendered as `data-value` attribute. @keywords cell value data-value */
    value?: string;
    /** Tag name used for the table cell. @keywords tag element name */
    tag?: string;
    /** Number of columns the cell spans. @keywords colspan span columns */
    colspan?: string | number;
    /** Number of rows the cell spans. @keywords rowspan span rows */
    rowspan?: string | number;
    /** Rendering key of the cell element. @keywords keyItem render key */
    keyItem?: string;
    /** Column or field index name. @keywords index column field */
    index?: string | number;
};
/** Incoming properties of the TableItem component. @keywords TableItem props incoming */
export type TableItemProps = TableItemPropsBasic & TableItemPropsToken;
/** Default values for TableItem properties. @keywords TableItem defaults */
export declare const defaultsTableItem: {
    align: string;
    alignVertical: string;
    tag: string;
};