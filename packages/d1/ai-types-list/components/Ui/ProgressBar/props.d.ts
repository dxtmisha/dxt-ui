// md5:101cffccebb39d2681b1d71546f26b7b true
import { type ProgressBarPropsBasic } from '@dxtmisha/constructor/ProgressBar';

export declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    overlay?: boolean;
    palette?: 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black' | 'white';
};
/** Progress bar component properties. @keywords progress_bar, props */
export type ProgressBarProps = ProgressBarPropsBasic & PropsToken;
/** Default property values. @keywords progress_bar, defaults */
export declare const defaults: Record<never, never>;