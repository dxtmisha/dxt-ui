// md5:3e3038c02d9113db5cd431768b3edddf true
import { type VideoPropsBasic } from '@dxtmisha/constructor/Video';

/** Available token values for video properties. @keywords video props values tokens aspectRatio fit rounded palette */
export declare const propsValues: {
    aspectRatio: string[];
    fit: string[];
    rounded: string[];
    palette: string[];
};

type PropsToken = {
    aspectRatio?: 'wide' | 'standard' | 'square' | 'vertical' | 'cinema' | 'auto';
    fit?: 'contain' | 'cover';
    disabled?: boolean;
    readonly?: boolean;
    rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
    bordered?: boolean;
    elevated?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};

/** Incoming video component properties, combining base video props with style and state tokens. @keywords video props properties token */
export type VideoProps = VideoPropsBasic<ButtonProps, IconProps, ImageProps, ProgressProps, SliderProps, MenuProps> & PropsToken;
/** Default values for video properties. @keywords video defaults */
export declare const defaults: Record<never, never>;