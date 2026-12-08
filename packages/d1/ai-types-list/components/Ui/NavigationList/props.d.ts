// md5:d0ba641b29109fa7cbed9989dd50c8d0 true
import { type NavigationListPropsBasic } from '@dxtmisha/constructor/NavigationList';
export declare const propsValues: {
    axis: string[];
};
type PropsToken = {
    axis?: 'x' | 'y';
    divider?: boolean;
};
/** Navigation list component properties. @keywords navigation, list, props */
export type NavigationListProps = NavigationListPropsBasic<IconProps, NavigationItemProps, InputProps> & PropsToken;
export declare const defaults: Record<never, never>;