// md5:614d733efaea7e9cf0f31478379be11e true
import { type SliderPropsBasic } from '@dxtmisha/constructor/Slider';

export declare const propsValues: {
    palette: string[];
};

type PropsToken = {
    selected?: boolean;
    disabled?: boolean;
    vertical?: boolean;
    palette?: 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black' | 'white';
};

/** Slider component properties. @keywords slider, properties, props */
export type SliderProps = SliderPropsBasic & PropsToken;

export declare const defaults: Record<never, never>;