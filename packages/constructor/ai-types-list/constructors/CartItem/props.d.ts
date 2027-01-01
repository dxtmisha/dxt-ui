// md5:634549a561f92a977e3bcbb7a65bfb63 true
import type { ConstrBind } from '@dxtmisha/functional';
type CartItemPropsToken = {
    compact?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    selected?: boolean;
    unavailable?: boolean;
};
/** Basic properties for the CartItem component. @keywords cart item props basic */
export type CartItemPropsBasic<Button extends ButtonPropsBasic = ButtonPropsBasic, Cell extends CellPropsBasic = CellPropsBasic, Checkbox extends CheckboxPropsBasic = CheckboxPropsBasic, Icon extends IconPropsBasic = IconPropsBasic, Image extends ImagePropsBasic = ImagePropsBasic, Price extends PricePropsBasic = PricePropsBasic, Quantity extends QuantityPropsBasic = QuantityPropsBasic> = AriaLabelPropsInclude & DescriptionProps & EnabledProps & EventClickProps & ImagePropsInclude<Image> & LabelProps & PricePropsInclude<Price> & QuantityPropsInclude<Quantity> & SkeletonPropsInclude & TextDeletePropsInclude & TextFavoritePropsInclude & TextQuantityPropsInclude & TextSelectItemPropsInclude & TextUnavailablePropsInclude & {
    /** Weight, package size, or short variant metadata. */
    meta?: string;
    /** Availability or status text; falls back to unavailable text when unavailable. */
    status?: string;
    /** Unit suffix for read-only quantity summary (e.g. "pcs", "kg"). */
    unit?: string;
    /** Language for number and price formatting. */
    language?: string;
    /** Displays a selection checkbox in the leading area. */
    selectable?: boolean;
    /** Whether the cart item is selected. */
    selected?: boolean;
    /** Displays the remove button when not readonly. */
    removable?: boolean;
    /** Displays the favorite toggle button. */
    favoriteShow?: boolean;
    /** Whether the cart item is marked as favorite. */
    favorite?: boolean;
    /** Shows a divider between adjacent cart items. */
    divider?: boolean;
    /** Compact row layout for checkout and order summary. */
    compact?: boolean;
    /** Marks the item as out of stock or unavailable. */
    unavailable?: boolean;
    /** Icon for the remove button. */
    iconDelete?: IconValue<Icon>;
    /** Icon for the inactive favorite button. */
    iconFavorite?: IconValue<Icon>;
    /** Icon for the active favorite button. */
    iconFavoriteActive?: IconValue<Icon>;
    /** HTML tag of the root element. */
    tag?: string;
    /** Additional attributes for the embedded Cell component. */
    cellAttrs?: ConstrBind<Cell>;
    /** Additional attributes for the selection Checkbox component. */
    checkboxAttrs?: ConstrBind<Checkbox>;
    /** Additional attributes for the favorite Button component. */
    buttonFavoriteAttrs?: ConstrBind<Button>;
    /** Additional attributes for the remove Button component. */
    buttonRemoveAttrs?: ConstrBind<Button>;
} & {
    /** Handler for v-model:quantity updates. */
    'onUpdate:quantity'?: ModelUpdateHandler<number>;
    /** Handler for v-model:selected updates. */
    'onUpdate:selected'?: ModelUpdateHandler<boolean>;
    /** Handler for v-model:favorite updates. */
    'onUpdate:favorite'?: ModelUpdateHandler<boolean>;
};
/** Incoming properties for the CartItem component. @keywords cart item props */
export type CartItemProps = CartItemPropsBasic & CartItemPropsToken;
/** Default values for CartItem properties. @keywords cart item defaults */
export declare const defaultsCartItem: {
    tag: string;
    divider: boolean;
    removable: boolean;
    iconDelete: string;
    iconFavorite: string;
    iconFavoriteActive: string;
};