// md5:70e7d7f92d2fd052570787a0d324fb5a true
import type { ConstrBind } from '@dxtmisha/functional';
type AlertPropsToken = {
    itemCenter?: boolean;
};
/** Basic properties for Alert @keywords alert, props, basic */
export type AlertPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, AlertLink extends AlertLinkPropsBasic = AlertLinkPropsBasic, Actions extends ActionsPropsBasic = ActionsPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic> = LabelProps & DescriptionProps & IconTrailingPropsInclude<Icon> & AlertLinkPropsInclude<AlertLink> & ActionsPropsInclude<Actions> & AriaRolePropsInclude & AriaLivePropsInclude & TextClosePropsInclude & {
    /** Trailing button value */
    button?: string | number | ConstrBind<Button>;
    /** Close button icon name */
    iconClose?: string;
    /** Shows the close button */
    closeButton?: boolean;
};
export type AlertProps = AlertPropsBasic & AlertPropsToken;
/** Default property values for Alert @keywords alert, defaults */
export declare const defaultsAlert: {
    itemCenter: boolean;
    role: string;
};