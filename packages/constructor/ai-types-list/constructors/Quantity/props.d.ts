// md5:b90ffcbe2922f130a85f14ca668e7839 true
import type { ConstrBind, NumberOrString } from '@dxtmisha/functional';
type QuantityPropsToken = {
    disabled?: boolean;
    readonly?: boolean;
    alwaysOpen?: boolean;
    editable?: boolean;
    block?: boolean;
};
/** Basic properties for the Quantity component. @keywords quantity props basic component input */
export type QuantityPropsBasic<Button extends ButtonPropsBasic = ButtonPropsBasic, FormattedNumber extends FormattedNumberPropsBasic = FormattedNumberPropsBasic, Icon extends IconPropsBasic = IconPropsBasic, Mask extends MaskPropsBasic = MaskPropsBasic> = AriaLabelPropsInclude & EnabledProps & FormattedNumberPropsInclude<FormattedNumber> & ModelProps<NumberOrString, number> & SkeletonPropsInclude & TextAddToCartPropsInclude & TextDecrementPropsInclude & TextDeletePropsInclude & TextIncrementPropsInclude & TextQuantityPropsInclude & {
    /** Current quantity value. */
    value?: NumberOrString;
    /** Minimum allowed quantity. */
    min?: NumberOrString;
    /** Maximum allowed quantity. */
    max?: NumberOrString;
    /** Step for increment/decrement; supports decimals. */
    step?: NumberOrString;
    /** Measurement unit code passed to FormattedNumber (e.g. "kilogram", "gram"). */
    unit?: string;
    /** Language for number formatting. */
    language?: string;
    /** Allows dropping quantity to zero and shows delete icon at last step. */
    removable?: boolean;
    /** Keeps minus/plus controls visible even when value is zero. */
    alwaysOpen?: boolean;
    /** Enables manual numeric entry via keyboard in the value area. */
    editable?: boolean;
    /** Stretches the control to full container width. */
    block?: boolean;
    /** Hides visible label on collapsed add-to-cart button (keeps aria-label). */
    labelHide?: boolean;
    /** Text before the quantity value. */
    prefix?: string;
    /** Text after the quantity value, e.g. "kg" or "pcs". */
    suffix?: string;
    /** Icon for add-to-cart button. */
    iconAdd?: IconValue<Icon>;
    /** Icon for decrement button. */
    iconDecrement?: IconValue<Icon>;
    /** Icon for decrement button at remove threshold. */
    iconDelete?: IconValue<Icon>;
    /** Icon for increment button. */
    iconIncrement?: IconValue<Icon>;
    /** Additional attributes for add-to-cart button. */
    buttonAddAttrs?: ConstrBind<Button>;
    /** Additional attributes for decrement/delete button. */
    buttonDecrementAttrs?: ConstrBind<Button>;
    /** Additional attributes for increment button. */
    buttonIncrementAttrs?: ConstrBind<Button>;
    /** Additional attributes for editable input. */
    inputAttrs?: ConstrBind;
    /** Explicit virtual keyboard mode override (auto-inferred as "numeric" or "decimal" by default). */
    inputMode?: QuantityInputMode;
    /** Additional attributes for embedded Mask component. */
    maskAttrs?: ConstrBind<Mask>;
};
export type QuantityProps = QuantityPropsBasic & QuantityPropsToken;
/** Default values for Quantity properties. @keywords defaults quantity min step removable icons */
export declare const defaultsQuantity: {
    min: number;
    step: number;
    removable: boolean;
    iconAdd: string;
    iconDecrement: string;
    iconDelete: string;
    iconIncrement: string;
};