// md5:23200f44b7b22f49554c2d520102587e true
import { type ChipPropsBasic } from '@dxtmisha/constructor/Chip';
/** Available token values for Chip props. @keywords chip props values tokens options */
export declare const propsValues: {
    adaptive: string[];
    container: string[];
    textAlign: string[];
    labelDir: string[];
    size: string[];
    palette: string[];
};
/** Token-based Chip property flags and values. @keywords chip props token flags values */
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
    textAlign?: 'left' | 'center' | 'right';
    labelDir?: 'ltr' | 'rtl';
    input?: boolean;
    assistive?: boolean;
    size?: 'xs' | 'sm' | 'md' | 'lg';
    roundedFull?: boolean;
    blur?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Combined Chip properties: base props plus token-based options. @keywords chip props options token */
export type ChipProps = ChipPropsBasic<IconProps, ProgressProps> & PropsToken;
/** Default Chip property values. @keywords chip defaults initial values */
export declare const defaults: Record<never, never>;
export {};