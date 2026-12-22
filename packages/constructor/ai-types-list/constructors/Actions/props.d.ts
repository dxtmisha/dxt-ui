// md5:84eaee52690b22afbaec3444076de376 true
import type { ConstrBind } from '@dxtmisha/functional';
type ActionsPropsToken = {
    align?: 'none' | 'center' | 'left' | 'right' | 'block' | 'auto';
    flexible?: boolean;
    wrap?: boolean;
};
/** Base props for Actions component with action lists and shared button attributes. @keywords actions props button list */
export type ActionsPropsBasic<Button extends ButtonPropsBasic = ButtonPropsBasic> = AreaPropsInclude & AriaLabelPropsInclude & AriaRolePropsInclude & TextActionsPropsInclude & {
    /** Primary action list. */
    list?: ConstrBind<Button>[];
    /** Secondary action list. */
    listSecondary?: ConstrBind<Button>[];
    /** Shared attributes for primary buttons. */
    buttonAttrs?: ConstrBind<Button>;
    /** Shared attributes for secondary buttons. */
    buttonSecondaryAttrs?: ConstrBind<Button>;
};
/** Incoming props for Actions component, combining base and token props. @keywords actions props token */
export type ActionsProps = ActionsPropsBasic & ActionsPropsToken;
/** Default values for Actions props. @keywords actions defaults */
export declare const defaultsActions: {
    align: string;
    area: string;
    role: string;
};