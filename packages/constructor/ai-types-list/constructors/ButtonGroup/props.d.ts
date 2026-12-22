// md5:c0215800a798ba93b658f4e98a116440 true
import type { ConstrBind } from '@dxtmisha/functional';
type ButtonGroupPropsToken = {
    orientation?: 'horizontal' | 'vertical';
    wrap?: boolean;
};
/** Basic properties for ButtonGroup component. @keywords ButtonGroup props basic */
export type ButtonGroupPropsBasic<Button extends ButtonPropsBasic = ButtonPropsBasic> = AreaPropsInclude & AriaLabelPropsInclude & AriaRolePropsInclude & SkeletonPropsInclude & {
    /** Primary list of button configurations. @keywords ButtonGroup list */
    list?: readonly ConstrBind<Button>[];
    /** Shared attributes for buttons. @keywords ButtonGroup buttonAttrs */
    buttonAttrs?: ConstrBind<Button>;
};
export type ButtonGroupProps = ButtonGroupPropsBasic & ButtonGroupPropsToken;
/** Default configuration values for ButtonGroup. @keywords ButtonGroup defaults configuration */
export declare const defaultsButtonGroup: ButtonGroupProps;