// md5:fe653ef1d2885d01dfc50dcbd81ab033 true
import { type MenuPropsBasic } from '@dxtmisha/constructor/Menu';
export declare const propsValues: {
    barsAdaptive: string[];
};
type PropsToken = {
    hideList?: boolean;
    barsAdaptive?: 'showAlways' | 'showSm' | 'showMd' | 'showLg' | 'showXl' | 'show2xl';
};
/** Menu component properties. @keywords menu, props, options */
export type MenuProps = MenuPropsBasic<ListProps, ListItemProps, BarsProps, WindowProps> & PropsToken;
/** Default menu property values. @keywords defaults */
export declare const defaults: Record<never, never>;