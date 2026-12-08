// md5:1cfc085700afa443787c780564d09048 true
import { type TableFlexHeaderItemPropsBasic } from '@dxtmisha/constructor/TableFlexHeaderItem';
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
/** Table flex header item component properties. @keywords table, flex, header, item, props */
export type TableFlexHeaderItemProps = TableFlexHeaderItemPropsBasic<ChipProps, IconProps, TooltipProps> & PropsToken;
/** Default property values. @keywords table, header, defaults */
export declare const defaults: Record<never, never>;