// md5:a6575dd73b157cf8cec9e3afa2acc0f7 true
import { type ProgressPropsBasic } from '@dxtmisha/constructor/Progress';

export declare const propsValues: {
    indeterminate: string[];
    position: string[];
    size: string[];
    palette: string[];
};

type PropsToken = {
    point?: boolean;
    linear?: boolean;
    circular?: boolean;
    indeterminate?: 'type1' | 'type2' | 'type3';
    position?: 'top' | 'bottom' | 'static';
    dense?: boolean;
    inverse?: boolean;
    size?: 'sm' | 'md' | 'lg';
    palette?: 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black' | 'white';
};

/** Progress component properties. @keywords progress, props */
export type ProgressProps = ProgressPropsBasic & PropsToken;

/** Default property values. @keywords defaults, progress */
export declare const defaults: Record<never, never>;