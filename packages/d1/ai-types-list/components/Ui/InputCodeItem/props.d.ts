// md5:1cbe67ab6b58daf91d2d1bca32dc2060 true
import { type InputCodeItemPropsBasic } from '@dxtmisha/constructor/InputCodeItem';

export declare const propsValues: {
    size: string[];
    palette: string[];
};

type PropsToken = {
    disabled?: boolean;
    success?: boolean;
    error?: boolean;
    hide?: boolean;
    size?: 'sm' | 'md' | 'lg' | 'display';
    blur?: boolean;
    palette?: 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black' | 'white';
};

/** Input code item component properties. @keywords input, code, item, props */
export type InputCodeItemProps = InputCodeItemPropsBasic & PropsToken;

/** Default property values. @keywords defaults, properties */
export declare const defaults: Record<never, never>;