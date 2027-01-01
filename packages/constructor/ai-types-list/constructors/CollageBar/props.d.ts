// md5:07799572995842f1a22abf5167900f86 true
/** Base props for CollageBar with button, selection, tag, icon, label/description and click events. @keywords CollageBar props button icon selected tag */
export type CollageBarPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic> = LabelProps & DescriptionProps & ButtonPropsInclude<Button> & EventClickProps & {
    /** Button configuration or text. @keywords button */
    button?: string | number | ConstrBind<Button>;
    /** Selected state. @keywords selected */
    selected?: boolean;
    /** Container HTML tag. @keywords tag */
    tag?: string;
    /** Button icon. @keywords icon */
    icon?: IconValue<Icon>;
};
type CollageBarPropsToken = {
    selected?: boolean;
    textAlign?: 'left' | 'center' | 'right';
    position?: 'top' | 'bottom' | 'static';
};
export type CollageBarProps = CollageBarPropsBasic & CollageBarPropsToken;
/** Default values for CollageBar properties. @keywords CollageBar defaults textAlign position tag */
export declare const defaultsCollageBar: {
    textAlign: string;
    position: string;
    tag: string;
};