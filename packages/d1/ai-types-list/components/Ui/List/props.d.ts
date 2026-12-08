// md5:50f57345e5068d42a06a1495fa4bf956 true
import { type ListPropsBasic } from '@dxtmisha/constructor/List';

export declare const propsValues: {
    axis: string[];
};
type PropsToken = {
    axis?: 'x' | 'y';
    divider?: boolean;
};
/** List component incoming properties. @keywords list, props, options */
export type ListProps = ListPropsBasic<IconProps, ListItemProps, InputProps> & PropsToken;
export declare const defaults: Record<never, never>;