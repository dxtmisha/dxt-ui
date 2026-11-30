// md5:45b6d5d92b243929731c1d71ed6869f7 true
export type IconPropsToken = {
    turn?: boolean;
    disabled?: boolean;
    hide?: boolean;
    asPalette?: boolean;
    dir?: boolean;
    overlay?: boolean;
    dynamic?: boolean;
    noPointerEvents?: boolean;
    start?: boolean;
    end?: boolean;
    high?: boolean;
    animationType?: 'type1' | 'type2';
    animationShow?: boolean;
};
/** Basic properties for the icon component. @keywords icon, props, basic */
export type IconPropsBasic<Image extends ImagePropsBasic = ImagePropsBasic> = SkeletonPropsInclude & AriaLabelPropsInclude & EventClickProps & {
    /** Active state of the icon. */
    active?: boolean;
    /** Value of the main icon. */
    icon?: ImageValue<Image>;
    /** Value of the active icon. */
    iconActive?: ImageValue<Image>;
    /** ARIA role for the icon; applied only when dynamic is enabled. @note Static icons render aria-hidden="true". */
    role?: RoleType;
    /** Tab index for keyboard navigation; applied only when dynamic is enabled and not disabled. */
    tabindex?: number | string;
};
export type IconProps = IconPropsBasic & IconPropsToken;
/** Default property values for the icon component. @keywords icon, defaults */
export declare const defaultsIcon: {
    animationType: string;
};