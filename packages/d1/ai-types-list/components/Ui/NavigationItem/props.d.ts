// md5:7f8009a15f02da317d26cc6d0efa59b3 true
export declare const propsValues: { iconAlign: string[]; controlPosition: string[]; fill: never[]; size: string[]; palette: string[]; };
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
/** Incoming properties for NavigationItem, combining base props with state and style tokens. @keywords NavigationItem props properties */
export type NavigationItemProps = NavigationItemPropsBasic<IconProps, BadgeProps, ProgressProps, CheckboxProps, RadioProps> & PropsToken;
/** Default property values for NavigationItem. @keywords NavigationItem defaults values */
export declare const defaults: Record<never, never>;
export {};