// md5:b6497db4d3abd1e44f80d4b4b5ca4782 true
import { type StepsPropsBasic } from '@dxtmiha/constructor/Steps';
/** Token properties for Steps component. @keywords Steps token props */
type PropsToken = {
    direction?: 'horizontal' | 'vertical';
    labelPlacement?: 'horizontal' | 'vertical';
    clickable?: boolean;
    dot?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    size?: 'sm' | 'md' | 'lg';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Available option values for Steps properties. @keywords Steps props values options */
export declare const propsValues: {
    direction: NonNullable<PropsToken['direction']>[];
    labelPlacement: NonNullable<PropsToken['labelPlacement']>[];
    size: NonNullable<PropsToken['size']>[];
    palette: NonNullable<PropsToken['palette']>[];
};
/** Incoming properties for Steps component. @keywords Steps props properties */
export type StepsProps = StepsPropsBasic<IconProps> & PropsToken;
/** Default property values for Steps. @keywords Steps defaults */
export declare const defaults: Record<never, never>;