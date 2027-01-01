// md5:a4c5946ed737f72734feeeefbeb47386 true
import { type SwatchPropsBasic } from '@dxtmisha/constructor/Swatch';
/** Available Swatch prop values for shape, size, and palette. @keywords swatch props values shape size palette */
export declare const propsValues: {
    shape: string[];
    size: string[];
    palette: string[];
};
type PropsToken = {
    shape?: 'circle' | 'rounded' | 'square' | 'pill';
    wrap?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    size?: 'sm' | 'md' | 'lg';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming Swatch properties combining base props with shape, size, palette, wrap, disabled, and readonly options. @keywords swatch props shape size palette wrap disabled readonly */
export type SwatchProps = SwatchPropsBasic<IconProps, ImageProps> & PropsToken;
/** Default Swatch property values. @keywords swatch defaults property values */
export declare const defaults: Record<never, never>;
export {};