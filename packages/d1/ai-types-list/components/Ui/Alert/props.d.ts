// md5:f1a103d44d750d72c0cf96ee0a07eedf true
import { type AlertPropsBasic } from '@dxtmisha/constructor/Alert';
export declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    itemCenter?: boolean;
    primary?: boolean;
    secondary?: boolean;
    palette?: 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black' | 'white';
};
/** Alert component properties. @keywords alert, props */
export type AlertProps = AlertPropsBasic<IconProps, AlertLinkProps, ActionsProps, ButtonProps> & PropsToken;
/** Default property values. @keywords alert, defaults */
export declare const defaults: Record<never, never>;