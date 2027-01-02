// md5:c2246dcb031dd8de4e2254e504bc9acf true
export declare const propsValues: {
    elevation: string[];
    palette: string[];
};
type PropsToken = {
    primary?: boolean;
    secondary?: boolean;
    inverse?: boolean;
    blur?: boolean;
    elevation?: 'sm' | 'md' | 'lg';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Surface component props with theme, blur, elevation, and palette options. @keywords surface props theme blur elevation palette */
export type SurfaceProps = SurfacePropsBasic & PropsToken;
/** Default values for surface properties. @keywords surface defaults */
export declare const defaults: Record<never, never>;