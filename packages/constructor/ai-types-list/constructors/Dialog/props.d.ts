// md5:e473e3ca2ba6037feab461c3987d196f true
import type { ConstrBind } from '@dxtmisha/functional';
type DialogPropsToken = {
    success?: boolean;
    error?: boolean;
    imagePosition?: 'top' | 'left';
};
/** Basic properties for Dialog component. @keywords dialog props basic */
export type DialogPropsBasic<Window extends WindowPropsBasic = WindowPropsBasic, Bars extends BarsPropsBasic = BarsPropsBasic, Icon extends IconPropsBasic = IconPropsBasic, Image extends ImagePropsBasic = ImagePropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic, Actions extends ActionsPropsBasic = ActionsPropsBasic> = ModalPropsBasic<Window, Bars, Actions, Image> & LabelProps & DescriptionProps & TextClosePropsInclude & TextOkPropsInclude & {
    /** Icon for the dialog. @keywords dialog icon */
    icon?: IconValue<Icon>;
    /** OK action button properties. @keywords dialog button ok */
    buttonOk?: string | ConstrBind<Button> | null;
    /** Close action button properties. @keywords dialog button close */
    buttonClose?: string | ConstrBind<Button> | null;
    /** Whether to show the close button. @keywords dialog close button */
    closeButton?: boolean;
    /** Close the dialog after clicking OK. @keywords dialog click ok close */
    clickOkAndClose?: boolean;
    /** Icon for the success state. @keywords dialog icon success */
    iconSuccess?: IconValue<Icon>;
    /** Icon for the error state. @keywords dialog icon error */
    iconError?: IconValue<Icon>;
    /** Additional attributes for the icon component. @keywords dialog icon attrs */
    iconAttrs?: ConstrBind<Icon>;
};
export type DialogProps = DialogPropsBasic & DialogPropsToken;
/** Default property values for Dialog. @keywords dialog defaults */
export declare const defaultsDialog: {
    imagePosition: string;
    barsBackHide: boolean;
    barsHide: boolean;
    clickOkAndClose: boolean;
};