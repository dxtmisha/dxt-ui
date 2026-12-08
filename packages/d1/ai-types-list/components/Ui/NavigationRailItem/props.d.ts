// md5:c2bc4684546f1c9a8ad000eecffbb0f3 true
import { type NavigationRailItemPropsBasic } from '@dxtmisha/constructor/NavigationRailItem';

export declare const propsValues: {
    palette: string[];
};

type PropsToken = {
    focus?: boolean;
    open?: boolean;
    selectedChild?: boolean;
    readonly?: boolean;
    disabled?: boolean;
    divider?: boolean;
    palette?: 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black' | 'white';
};

/** Navigation rail item props. @keywords navigation, rail, item, props */
export type NavigationRailItemProps = NavigationRailItemPropsBasic<IconProps, BadgeProps, ProgressProps> & PropsToken;

/** Default property values. @keywords defaults */
export declare const defaults: Record<never, never>;