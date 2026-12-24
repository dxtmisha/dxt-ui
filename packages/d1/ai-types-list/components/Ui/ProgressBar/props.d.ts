// md5:a860e90878012cecd065c14da0b930ee true
import { type ProgressBarPropsBasic } from '@dxtmisha/constructor/ProgressBar';
export declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    overlay?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming ProgressBar properties combining base props with local tokens. @keywords ProgressBar props properties overlay palette token */
export type ProgressBarProps = ProgressBarPropsBasic & PropsToken;
/** Default values for ProgressBar properties. @keywords ProgressBar defaults values */
export declare const defaults: Record<never, never>;
export {};