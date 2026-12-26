// md5:d0ce7cbd27771633805969c9b404469d true
/** Option values for cell divider label, padding, and palette properties. @keywords cell, props, values, dividerLabel, padding, palette */
export declare const propsValues: {
    dividerLabel: string[];
    padding: string[];
    palette: string[];
};
/** Token-based state flags and style variants for the cell. @keywords cell, tokens, props, variants, state */
type PropsToken = {
    focus?: boolean;
    selected?: boolean;
    readonly?: boolean;
    disabled?: boolean;
    dynamic?: boolean;
    dynamicHover?: boolean;
    divider?: boolean;
    dividerLabel?: 'always' | 'none' | 'adaptiveSm' | 'adaptiveMd' | 'adaptiveLg' | 'adaptiveXl' | 'adaptive2xl' | 'containerSm' | 'containerMd' | 'containerLg' | 'containerXl' | 'container2xl';
    iconTop?: boolean;
    paddingByIndent?: boolean;
    padding?: 'sm' | 'md' | 'lg' | 'ySm' | 'yMd' | 'yLg' | 'none';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming cell properties combined with icon and progress options. @keywords cell, props, properties, icon, progress */
export type CellProps = CellPropsBasic<IconProps, ProgressProps> & PropsToken;
/** Default values for cell properties. @keywords cell, defaults, default values */
export declare const defaults: Record<never, never>;