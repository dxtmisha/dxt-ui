// md5:008c0b6f7b70284d057738b43a589ae5 true
import type { ConstrBind } from '@dxtmisha/functional';
type DialogPropsToken = {
    success?: boolean;
    error?: boolean;
    imagePosition?: 'top' | 'left';
};
/** Basic properties for Dialog component. @keywords dialog props modal window */
export type DialogPropsBasic<Window extends WindowPropsBasic = WindowPropsBasic, Bars extends BarsPropsBasic = BarsPropsBasic, Icon extends IconPropsBasic = IconPropsBasic, Image extends ImagePropsBasic = ImagePropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic, Actions extends ActionsPropsBasic = ActionsPropsBasic> = ModalPropsBasic<Window, Bars, Actions, Image> & LabelProps & DescriptionProps & TextClosePropsInclude & TextOkPropsInclude & {
    /** Dialog icon. */
    icon?: IconValue<Icon>;
    /** OK button properties. */
    buttonOk?: string | ConstrBind<Button> | null;
    /** Close button properties. */
    buttonClose?: string | ConstrBind<Button> | null;
    /** Show close button. */
    closeButton?: boolean;
    /** Close dialog when OK is clicked. */
    clickOkAndClose?: boolean;
    /** Success state icon. */
    iconSuccess?: IconValue<Icon>;
    /** Error state icon. */
    iconError?: IconValue<Icon>;
    /** Additional icon attributes. */
    iconAttrs?: ConstrBind<Icon>;
};
export type DialogProps = DialogPropsBasic & DialogPropsToken;
/** Default Dialog property values. @keywords dialog defaults */
export declare const defaultsDialog: {
    imagePosition: string;
    barsBackHide: boolean;
    barsHide: boolean;
    clickOkAndClose: boolean;
};