// md5:18d6870e5f22b1b7bca7447d001da4c0 true
/** Available property values for the Quantity component. @keywords propsValues values options size palette */
export declare const propsValues: {
    size: string[];
    palette: string[];
};
type PropsToken = {
    disabled?: boolean;
    readonly?: boolean;
    alwaysOpen?: boolean;
    editable?: boolean;
    block?: boolean;
    size?: 'sm' | 'md' | 'lg';
    roundedFull?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties for the Quantity component. @keywords quantity props properties input number */
export type QuantityProps = QuantityPropsBasic<ButtonProps, FormattedNumberProps, IconProps, MaskProps> & PropsToken;
/** Default property values. @keywords defaults default values quantity */
export declare const defaults: Record<never, never>;
export {};