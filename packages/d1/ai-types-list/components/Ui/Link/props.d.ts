// md5:194c536073a0bae32426f2dce6faf197 true
export declare const propsValues: {
    size: string[];
    palette: string[];
};
/** Token-based props controlling link state, size and palette. @keywords link props token state */
type PropsToken = {
    focus?: boolean;
    disabled?: boolean;
    selected?: boolean;
    readonly?: boolean;
    underline?: boolean;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming link properties merging base link props with token props. @keywords link props type */
export type LinkProps = LinkPropsBasic<IconProps> & PropsToken;
/** Default values map for link properties. @keywords link defaults values */
export declare const defaults: Record<never, never>;