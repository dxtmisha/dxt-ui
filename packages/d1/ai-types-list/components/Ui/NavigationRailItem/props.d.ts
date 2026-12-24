// md5:c3b706a3f59fe62bb55885983096e688 true
/**
 * @keywords navigation rail item palette values props colors options
 */
export declare const propsValues: {
    palette: string[];
};
/**
 * State token properties for navigation rail item.
 * @keywords navigation rail item tokens focus open selected readonly disabled divider palette
 */
type PropsToken = {
    focus?: boolean;
    open?: boolean;
    selectedChild?: boolean;
    readonly?: boolean;
    disabled?: boolean;
    divider?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/**
 * Props for navigation rail item, combining base props with state tokens.
 * @keywords navigation rail item props type incoming properties state tokens
 */
export type NavigationRailItemProps = NavigationRailItemPropsBasic<IconProps, BadgeProps, ProgressProps> & PropsToken;
/**
 * Default property values for navigation rail item.
 * @keywords navigation rail item defaults values
 */
export declare const defaults: Record<never, never>;