// md5:09051ae9a3014e9fcf07b1c1227c8d48 true
/** Available property values @keywords props values size palette */
export declare const propsValues: {
    size: string[];
    palette: string[];
};
/** Token-based styling options for the Tag component @keywords tag token options */
type PropsToken = {
    disabled?: boolean;
    dot?: boolean;
    closable?: boolean;
    hide?: boolean;
    tonal?: boolean;
    primary?: boolean;
    outline?: boolean;
    size?: 'sm' | 'md' | 'lg';
    roundedFull?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming Tag component properties combining base props with token options @keywords tag props incoming */
export type TagProps = TagPropsBasic<IconProps> & PropsToken;
/** Default property values for the Tag component @keywords tag defaults */
export declare const defaults: Record<never, never>;