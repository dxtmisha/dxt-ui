// md5:6eb7ff1b5f8621eab0c5a9c166668483 true
import { type BadgePropsBasic } from '@dxtmisha/constructor/Badge';
export declare const propsValues: {
    overlap: string[];
    vertical: string[];
    horizontal: string[];
    size: string[];
    palette: string[];
};
type PropsToken = {
    selected?: boolean;
    hide?: boolean;
    dot?: boolean;
    inverse?: boolean;
    inverseContrast?: boolean;
    overlap?: 'rectangular' | 'circular' | 'static';
    vertical?: 'top' | 'center' | 'bottom';
    horizontal?: 'right' | 'center' | 'left';
    primary?: boolean;
    secondary?: boolean;
    outline?: boolean;
    size?: 'sm' | 'md' | 'lg';
    blur?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming badge properties combining base badge props with token modifiers. @keywords badge props properties token */
export type BadgeProps = BadgePropsBasic<IconProps> & PropsToken;
/** Default values for badge properties. @keywords badge defaults */
export declare const defaults: Record<never, never>;