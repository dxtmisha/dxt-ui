// md5:06daa4fd63a83cf55b70202bcfccc056 true
import type { ConstrBind } from '@dxtmisha/functional';

export type DialogPropsToken = {
    success?: boolean;
    error?: boolean;
    imagePosition?: 'top' | 'left';
};

/** Basic properties for Dialog component @keywords dialog, modal, window, props */
export type DialogPropsBasic<
    Window extends WindowPropsBasic = WindowPropsBasic,
    Bars extends BarsPropsBasic = BarsPropsBasic,
    Icon extends IconPropsBasic = IconPropsBasic,
    Image extends ImagePropsBasic = ImagePropsBasic,
    Button extends ButtonPropsBasic = ButtonPropsBasic,
    Actions extends ActionsPropsBasic = ActionsPropsBasic
> = ModalPropsBasic<Window, Bars, Actions, Image> & LabelProps & DescriptionProps & TextClosePropsInclude & TextOkPropsInclude & {
    /** Dialog icon */
    icon?: IconValue<Icon>;
    /** Positive action button properties */
    buttonOk?: string | ConstrBind<Button> | null;
    /** Close action button properties */
    buttonClose?: string | ConstrBind<Button> | null;
    /** Whether to show the close button */
    closeButton?: boolean;
    /** Whether to close the dialog upon clicking the OK button */
    clickOkAndClose?: boolean;
    /** Success state icon */
    iconSuccess?: IconValue<Icon>;
    /** Error state icon */
    iconError?: IconValue<Icon>;
    /** Additional attributes for the icon component */
    iconAttrs?: ConstrBind<Icon>;
};

/** Dialog component properties @keywords dialog, props */
export type DialogProps = DialogPropsBasic & DialogPropsToken;

/** Default property values for Dialog component @keywords dialog, defaults */
export declare const defaultsDialog: {
    imagePosition: string;
    barsBackHide: boolean;
    barsHide: boolean;
    clickOkAndClose: boolean;
};