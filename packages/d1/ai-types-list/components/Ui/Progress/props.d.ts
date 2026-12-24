// md5:48c1b31dcb23d2cecb69ff115029b03d true
import { type ProgressPropsBasic } from '@dxtmiha/constructor/Progress';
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
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Progress props combining base props with token overrides. @keywords progress props base token overrides */
export type ProgressProps = ProgressPropsBasic & PropsToken;
/** Default values for progress properties. @keywords defaults progress empty */
export declare const defaults: Record<never, never>;