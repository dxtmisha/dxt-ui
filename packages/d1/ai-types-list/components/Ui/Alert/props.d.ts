// md5:1dde4dfee100ca30a2b29dc686e53567 true
import { type AlertPropsBasic } from '@dxtmisha/constructor/Alert';
export declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    itemCenter?: boolean;
    primary?: boolean;
    secondary?: boolean;
    blur?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
export type AlertProps = AlertPropsBasic<IconProps, AlertLinkProps, ActionsProps, ButtonProps> & PropsToken;
export declare const defaults: Record<never, never>;
export {};