// md5:554c7cc3ffb20e9546b3caa5af53319d true
import type { ConstrBind, NumberOrString } from '@dxtmisha/functional';
/** Slot data passed to CartItem. @keywords cart item slot data */
export type CartItemSlotData = {
    value?: unknown;
    label?: NumberOrString;
    description?: NumberOrString;
    meta?: string;
    status?: string;
    price?: NumberOrString;
    priceOld?: NumberOrString;
    currency?: string;
    quantity?: NumberOrString;
    selected: boolean;
    favorite: boolean;
    unavailable: boolean;
    readonly: boolean;
    disabled: boolean;
    compact: boolean;
    remove: () => void;
    toggleFavorite: () => void;
    toggleSelected: () => void;
};
/** Component map for including CartItem. @keywords cart item component include */
export type CartItemComponentInclude = {
    cartItem?: object;
};
/** Props for including and configuring CartItem. @keywords cart item props include */
export type CartItemPropsInclude<CartItem extends CartItemPropsBasic = CartItemPropsBasic> = {
    cartItemAttrs?: ConstrBind<CartItem>;
};