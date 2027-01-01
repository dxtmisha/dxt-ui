// md5:d826401d77aeeb8a48251823a877fc97 true
import { type CartItemPropsBasic } from '@dxtmisha/constructor/CartItem';

/** Available values for property options. @keywords props values palette */
export declare const propsValues: {
    palette: string[];
};

type PropsToken = {
    compact?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    selected?: boolean;
    unavailable?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};

/** Incoming properties for a cart item component. @keywords cart item props properties */
export type CartItemProps = CartItemPropsBasic<ButtonProps, CellProps, CheckboxProps, IconProps, ImageProps, PriceProps, QuantityProps> & PropsToken;

/** Default values for cart item properties. @keywords cart item defaults */
export declare const defaults: Record<never, never>;