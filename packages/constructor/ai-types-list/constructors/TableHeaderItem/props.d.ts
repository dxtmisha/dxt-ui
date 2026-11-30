// md5:6863367011307bf75185a1a19272085b true
import type { ConstrBind, SortDir } from '@dxtmisha/functional';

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

/** Basic properties for the table header item component. @keywords table, header, cell, item, props */
export type TableHeaderItemPropsBasic<Chip extends ChipPropsBasic = ChipPropsBasic, Icon extends IconPropsBasic = IconPropsBasic, Tooltip extends TooltipProps = TooltipProps> = TableItemPropsBasic & ChipPropsInclude<Chip> & TooltipPropsInclude<Tooltip> & {
    /** Header cell scope. */
    scope?: 'row' | 'col' | 'rowgroup' | 'colgroup';
    /** Whether to display sorting controls. */
    showSort?: boolean;
    /** Current sorted column key or index. */
    sortColumn?: string | number;
    /** Sorting direction. */
    sortDir?: SortDir;
    /** Tooltip trigger icon. */
    iconTooltip?: string | ConstrBind<Icon>;
    /** Default sorting icon. */
    iconSort?: string | ConstrBind<Icon>;
    /** Ascending sort direction icon. */
    iconArrowUp?: string | ConstrBind<Icon>;
    /** Descending sort direction icon. */
    iconArrowDown?: string | ConstrBind<Icon>;
};

export type TableHeaderItemProps = TableHeaderItemPropsBasic & TableHeaderItemPropsToken;

/** Default property values for table header item. @keywords defaults, table, header */
export declare const defaultsTableHeaderItem: {
    align: string;
    alignVertical: string;
    tag: string;
};