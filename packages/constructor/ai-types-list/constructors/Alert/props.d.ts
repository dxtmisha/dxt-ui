// md5:1e8f9c1967495eb3a1f119e97a65f0e0 true
import type { ConstrBind } from '@dxtmisha/functional';
/** Token properties for Alert. @keywords Alert token props */
type AlertPropsToken = {
    itemCenter?: boolean;
};
/** Basic Alert properties with icon, link, actions, button and close controls. @keywords Alert props basic */
export type AlertPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, AlertLink extends AlertLinkPropsBasic = AlertLinkPropsBasic, Actions extends ActionsPropsBasic = ActionsPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic> = LabelProps & DescriptionProps & IconTrailingPropsInclude<Icon> & AlertLinkPropsInclude<AlertLink> & ActionsPropsInclude<Actions> & AriaRolePropsInclude & AriaLivePropsInclude & TextClosePropsInclude & SkeletonPropsInclude & {
    /** Trailing button value. @keywords button action */
    button?: string | number | ConstrBind<Button>;
    /** Close button icon name. @keywords icon close */
    iconClose?: string;
    /** Shows the close button. @keywords close button */
    closeButton?: boolean;
};
export type AlertProps = AlertPropsBasic & AlertPropsToken;
/** Default Alert property values. @keywords Alert defaults */
export declare const defaultsAlert: {
    itemCenter: boolean;
    role: string;
};
export {};