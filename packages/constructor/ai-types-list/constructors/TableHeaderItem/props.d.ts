// md5:87659e8b58eb621e98a79109fd44e018 true
import type { ConstrBind, SortDir } from '@dxtmisha/functional';

/** Token properties for TableHeaderItem. @keywords table header item token props */
type TableHeaderItemPropsToken = {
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

/** Base properties for a table header item. @keywords table header item props basic */
export type TableHeaderItemPropsBasic<Chip extends ChipPropsBasic = ChipPropsBasic, Icon extends IconPropsBasic = IconPropsBasic, Tooltip extends TooltipProps = TooltipProps> = TableItemPropsBasic & ChipPropsInclude<Chip> & TooltipPropsInclude<Tooltip> & {
    /** Header scope. */
    scope?: 'row' | 'col' | 'rowgroup' | 'colgroup';
    /** Whether the cell belongs to a table footer row. */
    isFoot?: boolean;
    /** Whether to show sorting. */
    showSort?: boolean;
    /** Current sorted column index name. */
    sortColumn?: string | number;
    /** Sorting direction. */
    sortDir?: SortDir;
    /** Tooltip control icon. */
    iconTooltip?: string | ConstrBind<Icon>;
    /** Sorting icon. */
    iconSort?: string | ConstrBind<Icon>;
    /** Ascending sort arrow icon. */
    iconArrowUp?: string | ConstrBind<Icon>;
    /** Descending sort arrow icon. */
    iconArrowDown?: string | ConstrBind<Icon>;
};

/** Incoming properties for TableHeaderItem. @keywords table header item props */
export type TableHeaderItemProps = TableHeaderItemPropsBasic & TableHeaderItemPropsToken;

/** Default values for TableHeaderItem properties. @keywords table header item defaults */
export declare const defaultsTableHeaderItem: {
    align: string;
    alignVertical: string;
    tag: string;
};