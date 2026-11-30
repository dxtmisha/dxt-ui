// md5:4a80f78d906cfc77804dc55c64219cb6 true
import type { ConstrBind } from '@dxtmisha/functional';
type AlertPropsToken = {
    itemCenter?: boolean;
};
/** Base properties for Alert component @keywords alert, props */
export type AlertPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, AlertLink extends AlertLinkPropsBasic = AlertLinkPropsBasic, Actions extends ActionsPropsBasic = ActionsPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic> = LabelProps & DescriptionProps & IconTrailingPropsInclude<Icon> & AlertLinkPropsInclude<AlertLink> & ActionsPropsInclude<Actions> & AriaRolePropsInclude & AriaLivePropsInclude & TextClosePropsInclude & {
    /** Trailing button value */
    button?: string | number | ConstrBind<Button>;
    /** Close button icon name */
    iconClose?: string;
    /** Shows the close button */
    closeButton?: boolean;
};
export type AlertProps = AlertPropsBasic & AlertPropsToken;
/** Default values for Alert properties @keywords alert, defaults */
export declare const defaultsAlert: {
    itemCenter: boolean;
    role: string;
};