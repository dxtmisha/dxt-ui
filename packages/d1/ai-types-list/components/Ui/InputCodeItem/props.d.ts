// md5:c940817f1cdc9dbf582832b836f10cf1 true
import { type InputCodeItemPropsBasic } from '@dxtmisha/constructor/InputCodeItem';
/** Allowed values for InputCodeItem props. @keywords propsValues, size, palette, allowed values */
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
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Props for InputCodeItem, combining base props with token variants. @keywords InputCodeItem props, token, size, palette, state */
export type InputCodeItemProps = InputCodeItemPropsBasic & PropsToken;
/** Default prop values for InputCodeItem. @keywords defaults, InputCodeItem */
export declare const defaults: Record<never, never>;