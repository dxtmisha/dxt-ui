// md5:79a4f413d7b8c957226b9f5143aff23e true
import type { ConstrBind } from '@dxtmisha/functional';

export type ActionsPropsToken = {
    align?: 'none' | 'center' | 'left' | 'right' | 'block' | 'auto';
    flexible?: boolean;
    wrap?: boolean;
};
/** Basic properties for Actions component. @keywords actions, props */
export type ActionsPropsBasic<Button extends ButtonPropsBasic = ButtonPropsBasic> = AreaPropsInclude & AriaLabelPropsInclude & AriaRolePropsInclude & TextActionsPropsInclude & {
    /** Primary list of action configurations. */
    list?: ConstrBind<Button>[];
    /** Secondary list of action configurations. */
    listSecondary?: ConstrBind<Button>[];
    /** Shared attributes for buttons in primary list. */
    buttonAttrs?: ConstrBind<Button>;
    /** Shared attributes for buttons in secondary list. */
    buttonSecondaryAttrs?: ConstrBind<Button>;
};
export type ActionsProps = ActionsPropsBasic & ActionsPropsToken;
/** Default values for Actions component properties. @keywords actions, defaults */
export declare const defaultsActions: {
    align: string;
    area: string;
};