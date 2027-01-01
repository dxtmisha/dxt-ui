// md5:536261302f887e4fb0662b557d56c7b4 true
/** Available token values for map properties. @keywords map props token values */
export declare const propsValues: {
    aspectRatio: string[];
    rounded: string[];
    palette: string[];
};
type PropsToken = {
    aspectRatio?: 'wide' | 'standard' | 'square' | 'auto';
    disabled?: boolean;
    rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
    bordered?: boolean;
    elevated?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming Map component properties. @keywords map props properties */
export type MapProps = MapPropsBasic<ButtonProps, IconProps, ProgressProps, MapControlsProps, MapControlZoomProps, MapControlGeolocationProps, MapControlMapTypeProps, MapControlScaleProps, MapControlSearchProps> & PropsToken;
/** Default Map property values. @keywords map defaults */
export declare const defaults: Record<never, never>;