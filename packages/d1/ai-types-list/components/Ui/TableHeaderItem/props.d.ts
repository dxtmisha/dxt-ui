// md5:8e3146dc6027b394cc7ed653495f43b8 true
import { type TableHeaderItemPropsBasic } from '@dxtmisha/constructor/TableHeaderItem';
export declare const propsValues: {
    align: string[];
    alignVertical: string[];
};
type PropsToken = {
    selected?: boolean;
    disabled?: boolean;
    align?: 'left' | 'center' | 'right';
    alignVertical?: 'top' | 'center' | 'bottom';
    dividerX?: boolean;
    dividerY?: boolean;
    labelClamp?: boolean;
    stickyTop?: boolean;
    stickyLeft?: boolean;
};
/** Table header item properties. @keywords table, header, item, props */
export type TableHeaderItemProps = TableHeaderItemPropsBasic<ChipProps, IconProps, TooltipProps> & PropsToken;
/** Default property values. @keywords defaults, table, header */
export declare const defaults: Record<never, never>;