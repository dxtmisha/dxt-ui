// md5:9fce59f7bd580cfb2831525d5a3f2590 true
import { type ResultPropsBasic } from '@dxtmisha/constructor/Result';
/** Available option values for Result component properties. @keywords result props values status size palette */
export declare const propsValues: {
    status: string[];
    size: string[];
    palette: string[];
};
type PropsToken = {
    status?: 'success' | 'error' | 'warning' | 'info' | 'empty';
    compact?: boolean;
    bordered?: boolean;
    size?: 'sm' | 'md' | 'lg';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties for Result component. @keywords result props properties */
export type ResultProps = ResultPropsBasic<ActionsProps, IconProps, ImageProps> & PropsToken;
/** Default property values for Result component. @keywords result defaults */
export declare const defaults: Record<never, never>;