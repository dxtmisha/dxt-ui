// md5:c0ee264e11e7ad4df79813526ffbef21 true
import { type ClockDialPropsBasic } from '@dxtmisha/constructor/ClockDial';

export declare const propsValues: {
    type: string[];
    palette: string[];
};

type PropsToken = {
    disabled?: boolean;
    readonly?: boolean;
    type?: '12' | '24' | 'minute' | 'second';
    palette?: 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black' | 'white';
};

/** Clock dial component properties contract. @keywords clock, dial, properties, options */
export type ClockDialProps = ClockDialPropsBasic & PropsToken;

export declare const defaults: Record<never, never>;