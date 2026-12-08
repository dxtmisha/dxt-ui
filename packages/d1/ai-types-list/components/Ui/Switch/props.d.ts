// md5:238264f04985daaf202b509adbc7e463 true
import { type SwitchPropsBasic } from '@dxtmisha/constructor/Switch';

export declare const propsValues: {
    adaptive: string[];
    container: string[];
    palette: string[];
};

type PropsToken = {
    block?: boolean;
    adaptive?: 'rightAlways' | 'rightSm' | 'rightMd' | 'rightLg' | 'rightXl' | 'right2xl';
    container?: 'rightSm' | 'rightMd' | 'rightLg' | 'rightXl' | 'right2xl';
    required?: boolean;
    itemCenter?: boolean;
    focus?: boolean;
    disabled?: boolean;
    palette?: 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black' | 'white';
};

/** Switch component properties. @keywords switch, props */
export type SwitchProps = SwitchPropsBasic<ImageProps, FieldMessageProps, FieldCounterProps, ProgressProps> & PropsToken;

/** Default property values. @keywords switch, defaults */
export declare const defaults: Record<never, never>;