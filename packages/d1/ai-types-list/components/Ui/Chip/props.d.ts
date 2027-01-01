// md5:2774cd23abbb711d35d5f21e414cf368 true
/** Available token values for Chip component properties. @keywords chip propsValues token values */
export declare const propsValues: {
    adaptive: string[];
    container: string[];
    textAlign: string[];
    labelDir: string[];
    size: string[];
    palette: string[];
};
/** Token properties for the Chip component. @keywords chip props token */
type PropsToken = {
    focus?: boolean;
    disabled?: boolean;
    selected?: boolean;
    readonly?: boolean;
    adaptive?: 'iconAlways' | 'block' | 'auto' | 'iconSm' | 'iconMd' | 'iconLg' | 'iconXl' | 'icon2xl' | 'fullSm' | 'fullMd' | 'fullLg' | 'fullXl' | 'full2xl';
    container?: 'iconSm' | 'iconMd' | 'iconLg' | 'iconXl' | 'icon2xl' | 'fullSm' | 'fullMd' | 'fullLg' | 'fullXl' | 'full2xl';
    inverse?: boolean;
    inverseContrast?: boolean;
    grid?: boolean;
    textAlign?: 'left' | 'center' | 'right' | 'between';
    labelDir?: 'ltr' | 'rtl';
    input?: boolean;
    assistive?: boolean;
    size?: 'xs' | 'sm' | 'md' | 'lg';
    roundedFull?: boolean;
    blur?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties for the Chip component. @keywords chip props */
export type ChipProps = ChipPropsBasic<IconProps, ProgressProps> & PropsToken;
/** Default values for Chip properties. @keywords chip defaults */
export declare const defaults: Record<never, never>;