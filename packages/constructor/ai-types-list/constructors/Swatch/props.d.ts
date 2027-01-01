// md5:84b1c4e7d485b1db3d3c1fc28b0d28b1 true
import type { ConstrBind } from '@dxtmisha/functional';
type SwatchPropsToken = {
    shape?: 'circle' | 'rounded' | 'square' | 'pill';
    wrap?: boolean;
    disabled?: boolean;
    readonly?: boolean;
};
/** Basic properties for the Swatch component. @keywords swatch, props, selection, swatches */
export type SwatchPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Image extends ImagePropsBasic = ImagePropsBasic> = AriaLabelPropsInclude & EnabledProps & LabelProps & ModelProps<SwatchValue, SwatchValue> & SkeletonPropsInclude & TextUnavailablePropsInclude & {
    /** Selected value or values. */
    value?: SwatchValue;
    /** Available swatch options. */
    items?: readonly SwatchItem[];
    /** Enables multi-selection array mode. */
    multiple?: boolean;
    /** Allows deselecting the active single option. */
    allowEmpty?: boolean;
    /** Shows the selected label next to the group label. */
    selectedLabelShow?: boolean;
    /** Allows clicking out-of-stock swatches. */
    allowOutOfStockClick?: boolean;
    /** Checkmark icon shown over selected color or image swatches. */
    iconCheck?: IconValue<Icon>;
    /** Additional attributes for embedded Image components. */
    imageAttrs?: ConstrBind<Image>;
    /** Additional attributes for embedded Icon components. */
    iconAttrs?: ConstrBind<Icon>;
};
export type SwatchProps = SwatchPropsBasic & SwatchPropsToken;
/** Default values for Swatch properties. @keywords swatch, defaults */
export declare const defaultsSwatch: {
    shape: string;
    wrap: boolean;
    iconCheck: string;
    selectedLabelShow: boolean;
};