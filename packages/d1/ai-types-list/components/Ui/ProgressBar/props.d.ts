// md5:754cd4f32cee44cd91137e19d01e0797 true
import { type ProgressBarPropsBasic } from '@dxtmisha/constructor/ProgressBar';
export declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    overlay?: boolean;
    blur?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Progress bar properties with palette, overlay, and blur tokens. @keywords progress bar props palette overlay blur */
export type ProgressBarProps = ProgressBarPropsBasic & PropsToken;
/** Default property values. @keywords progress bar defaults */
export declare const defaults: Record<never, never>;
export {};