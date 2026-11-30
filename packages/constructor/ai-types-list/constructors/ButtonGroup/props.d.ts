// md5:8dab555ad1f1042959c0aead59b445bf true
import type { ConstrBind } from '@dxtmisha/functional';

export type ButtonGroupPropsToken = {
    orientation?: 'horizontal' | 'vertical';
    wrap?: boolean;
};

/** Basic properties for ButtonGroup component. @keywords button-group, basic, props */
export type ButtonGroupPropsBasic<Button extends ButtonPropsBasic = ButtonPropsBasic> = AreaPropsInclude & AriaLabelPropsInclude & AriaRolePropsInclude & SkeletonPropsInclude & {
    /** Primary list of button configurations. */
    list?: readonly ConstrBind<Button>[];
    /** Shared attributes applied across buttons. */
    buttonAttrs?: ConstrBind<Button>;
};

export type ButtonGroupProps = ButtonGroupPropsBasic & ButtonGroupPropsToken;

/** Default property values for ButtonGroup component. @keywords defaults, button-group */
export declare const defaultsButtonGroup: ButtonGroupProps;