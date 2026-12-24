// md5:7e2b011b1af1504d58db23d9c9a0462c true
import { type ListItemPropsBasic } from '@dxtmisha/constructor/ListItem';
/** Available values for each list item property. @keywords list item props values options */
export declare const propsValues: {
    iconAlign: string[];
    controlPosition: string[];
    fill: never[];
    size: string[];
    palette: string[];
};
type PropsToken = {
    focus?: boolean;
    open?: boolean;
    selectedChild?: boolean;
    readonly?: boolean;
    disabled?: boolean;
    iconTop?: boolean;
    iconAlign?: 'center' | 'edge';
    controlPosition?: 'start' | 'end' | 'autoSm' | 'autoMd' | 'autoLg' | 'autoXl' | 'auto2xl';
    fill?: string | 'custom';
    divider?: boolean;
    size?: 'sm' | 'md' | 'lg';
    dense?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming list item properties. @keywords list item props contract */
export type ListItemProps = ListItemPropsBasic<IconProps, BadgeProps, ProgressProps, CheckboxProps, RadioProps> & PropsToken;
/** Default values for list item properties. @keywords list item defaults */
export declare const defaults: Record<never, never>;