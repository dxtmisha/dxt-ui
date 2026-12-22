// md5:fe54e82052ac6ecce497ee3fbc2871c2 true
type IconPropsToken = {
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
/** Basic properties for the icon component. @keywords icon props basic */
export type IconPropsBasic<Image extends ImagePropsBasic = ImagePropsBasic> = SkeletonPropsInclude & AriaLabelPropsInclude & EventClickProps & {
    /** Active state of the icon. @keywords icon active */
    active?: boolean;
    /** Main icon value. @keywords icon value */
    icon?: ImageValue<Image>;
    /** Active icon value. @keywords icon active value */
    iconActive?: ImageValue<Image>;
    /** ARIA role (used only when `dynamic` is enabled; static icons render `aria-hidden="true"` and ignore `role` and `ariaLabel`). @keywords icon role aria */
    role?: RoleType;
    /** Tab index for keyboard navigation (used only when `dynamic` is enabled and not `disabled`). @keywords icon tabindex keyboard */
    tabindex?: number | string;
};
export type IconProps = IconPropsBasic & IconPropsToken;
/** Default property values for the icon component. @keywords icon defaults */
export declare const defaultsIcon: {
    animationType: string;
};