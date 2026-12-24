// md5:5434e211fb14ef425dea7e647a0a097b true
export declare const propsValues: {
    elevation: string[];
    palette: string[];
};
/** Token-based styling flags for the surface component. @keywords surface, tokens, props, elevation, palette, blur */
type PropsToken = {
    primary?: boolean;
    secondary?: boolean;
    blur?: boolean;
    elevation?: 'sm' | 'md' | 'lg';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Properties for the surface component. @keywords surface, props, component */
export type SurfaceProps = SurfacePropsBasic & PropsToken;
/** Default surface property values. @keywords surface, defaults, props */
export declare const defaults: Record<never, never>;
export {};