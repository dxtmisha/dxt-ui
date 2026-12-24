// md5:025f5cda5a5412d0ef4af686ba07034f true
export declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    selected?: boolean;
    disabled?: boolean;
    vertical?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
export type SliderProps = SliderPropsBasic & PropsToken;
export declare const defaults: Record<never, never>;