// md5:c639f8781489f419bd0d8edb7f76e00d true
import { type ButtonPropsBasic } from '@dxtmisha/constructor/Button';
/** Available option values for button token properties. @keywords button props values options */
export declare const propsValues: {
    adaptive: string[];
    container: string[];
    textAlign: string[];
    labelDir: string[];
    size: string[];
    palette: string[];
};
/** Tokenized visual and state properties for button styling and behavior. @keywords button token props state visual adaptive container palette */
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
/** Combined button properties including inherited button props and tokenized visual/state options. @keywords button props token visual state palette size adaptive */
export type ButtonProps = ButtonPropsBasic<IconProps, ProgressProps> & PropsToken;
/** Default values for button properties. @keywords button defaults */
export declare const defaults: Record<never, never>;