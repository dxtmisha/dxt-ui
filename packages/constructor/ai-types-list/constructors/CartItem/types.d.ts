// md5:3518c7e29c44d1417f4c99b6d547e6af true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Component dependencies required for CartItem functionality. @keywords cart-item components */
export type CartItemComponents = ButtonComponentInclude & CellComponentInclude & ImageComponentInclude & PriceComponentInclude & QuantityComponentInclude & {
    /** Checkbox component configuration. */
    checkbox?: object;
};
/** Events emitted by CartItem. @keywords cart-item events */
export type CartItemEmits = EventClickEmits & {
    /** Emitted for v-model:quantity synchronization. */
    'update:quantity': [value: number];
    /** Emitted for v-model:selected synchronization. */
    'update:selected': [value: boolean];
    /** Emitted for v-model:favorite synchronization. */
    'update:favorite': [value: boolean];
    /** Emitted when quantity changes with full payload. */
    'quantityChange': [value: number, data: QuantityEventData];
    /** Emitted when selection state changes. */
    'select': [value: boolean];
    /** Emitted when favorite state toggles. */
    'favorite': [value: boolean];
    /** Emitted when item removal is requested. */
    'remove': [];
};
/** Public methods exposed by CartItem. @keywords cart-item expose */
export interface CartItemExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Moves focus to the embedded Quantity control when active. */
    focusQuantity: () => void;
    /** Emits remove event when item removal is permitted. */
    remove: () => void;
    /** Toggles the favorite state. */
    toggleFavorite: () => void;
    /** Toggles the selection state. */
    toggleSelected: () => void;
}
/** Slots available for CartItem. @keywords cart-item slots */
export interface CartItemSlots {
    /** Extra content rendered in the bottom body area. */
    default?(props: CartItemSlotData): any;
    /** Replaces the leading area (checkbox + media) inside Cell. */
    leading?(props: CartItemSlotData): any;
    /** Replaces the thumbnail media element. */
    media?(props: CartItemSlotData): any;
    /** Replaces the title inside Cell. */
    title?(props: CartItemSlotData): any;
    /** Replaces the meta/description line inside Cell. */
    meta?(props: CartItemSlotData): any;
    /** Replaces the status/caption badge inside Cell. */
    status?(props: CartItemSlotData): any;
    /** Replaces the Price component. */
    price?(props: CartItemSlotData): any;
    /** Content before the price. */
    pricePrefix?(props: PriceSlotData): any;
    /** Replaces the current price value. */
    priceValue?(props: PriceSlotData): any;
    /** Replaces the old price. */
    priceOld?(props: PriceSlotData): any;
    /** Replaces the discount badge. */
    priceDiscount?(props: PriceSlotData): any;
    /** Content after the price. */
    priceSuffix?(props: PriceSlotData): any;
    /** Replaces the Quantity stepper or static counter. */
    quantity?(props: CartItemSlotData): any;
    /** Replaces the favorite and remove action buttons. */
    actions?(props: CartItemSlotData): any;
    /** Extra trailing content appended inside Cell trailing slot. */
    trailing?(props: CartItemSlotData): any;
    /** Replaces the bottom body row inside Cell. */
    body?(props: CartItemSlotData): any;
}
/** CSS class names for CartItem sub-elements. @keywords cart-item classes */
export type CartItemClasses = {
    main: ConstrClass;
    cell: string;
    checkbox: string;
    media: string;
    image: string;
    title: string;
    link: string;
    meta: string;
    status: string;
    price: string;
    quantity: string;
    quantityStatic: string;
    actions: string;
    favorite: string;
    remove: string;
    body: string;
};