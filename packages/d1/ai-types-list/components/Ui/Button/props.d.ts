// md5:b04437c9d82ed4de473e47892ac876d2 true
import { type ButtonPropsBasic } from '@dxtmisha/constructor/Button';
export declare const propsValues: {
    adaptive: string[];
    container: string[];
    textAlign: string[];
    labelDir: string[];
    size: string[];
    palette: string[];
};
/** Button modifier and state token properties. @keywords button token props states */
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
    primary?: boolean;
    secondary?: boolean;
    outline?: boolean;
    text?: boolean;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    roundedFull?: boolean;
    blur?: boolean;
    hasLabelMinWidth?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Button component properties combining base button props with token modifiers. @keywords button props properties */
export type ButtonProps = ButtonPropsBasic<IconProps, ProgressProps> & PropsToken;
/** Default button property values. @keywords button defaults properties */
export declare const defaults: Record<never, never>;