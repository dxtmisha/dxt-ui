// md5:831b8f63e78b2efd6e6d61824f60c91b true
export declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    itemCenter?: boolean;
    primary?: boolean;
    secondary?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Alert component props combining base alert properties with token options (color palette, emphasis, item alignment). @keywords alert props types palette primary secondary itemCenter */
export type AlertProps = AlertPropsBasic<IconProps, AlertLinkProps, ActionsProps, ButtonProps> & PropsToken;
/** Default values for alert props. @keywords alert defaults */
export declare const defaults: Record<never, never>;
export {};