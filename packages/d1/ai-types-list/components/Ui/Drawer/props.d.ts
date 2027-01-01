// md5:e77fdd2e7b3ec4c8d58966f4181bba11 true
export declare const propsValues: {
    position: string[];
    width: string[];
};
type PropsToken = {
    position?: 'right' | 'left' | 'top' | 'bottom';
    divider?: boolean;
    width?: 'sm' | 'md' | 'lg' | 'full' | 'auto';
};
/** Drawer component properties combining base drawer props with position, divider, and width tokens. @keywords drawer props position divider width */
export type DrawerProps = DrawerPropsBasic<WindowProps, BarsProps, ActionsProps> & PropsToken;
/** Default values for drawer properties. @keywords drawer defaults */
export declare const defaults: Record<never, never>;