// md5:03a72bcbd327089d2c7864153b42ca4f true
import type { ConstrBind, NumberOrString } from '@dxtmisha/functional';

/** Source that triggered a quantity change. @keywords quantity source action origin */
export type QuantitySource = 'add' | 'increment' | 'decrement' | 'remove' | 'input' | 'api';

/** Virtual keyboard input mode for manual quantity editing. @keywords quantity input keyboard mode type */
export type QuantityInputMode = 'none' | 'text' | 'tel' | 'url' | 'email' | 'numeric' | 'decimal' | 'search';

/** Payload emitted on quantity change events. @keywords quantity event payload value previous source */
export type QuantityEventData = {
    /** New quantity value. */
    value: number;
    /** Previous quantity value. */
    previous: number;
    /** Source of the change. */
    source: QuantitySource;
};

/** Data exposed to Quantity slots. @keywords quantity slot data render context methods */
export type QuantitySlotData = {
    /** Current numeric value. */
    value: number;
    /** Minimum positive quantity. */
    min: number;
    /** Maximum quantity, unbounded when omitted. */
    max?: number;
    /** Step increment. */
    step: number;
    /** Whether the quantity is greater than zero. */
    active: boolean;
    /** Whether the collapsed add button is shown. */
    collapsed: boolean;
    /** Whether removing down to zero is allowed. */
    removable: boolean;
    /** Whether the next decrement removes the item. */
    atRemoveThreshold: boolean;
    /** Whether manual keyboard editing is enabled. */
    editable: boolean;
    /** Whether the control is disabled. */
    disabled: boolean;
    /** Whether the control is read-only. */
    readonly: boolean;
    /** Adds the initial quantity. @keywords add initial quantity */
    add: () => number;
    /** Increments the quantity by one step. @keywords increment increase plus */
    increment: () => number;
    /** Decrements the quantity or removes it at threshold. @keywords decrement decrease minus remove */
    decrement: () => number;
    /** Resets the quantity to zero when removable. @keywords remove reset zero */
    remove: () => number;
    /** Sets the quantity to a specific number. @keywords set value update */
    setValue: (value: number) => number;
};

/** Component map for including the Quantity component. @keywords quantity component include map */
export type QuantityComponentInclude = {
    /** Quantity component configuration. */
    quantity?: object;
};

/** Props used to include and configure the Quantity component. @keywords quantity props include attributes */
export type QuantityPropsInclude<Quantity extends QuantityPropsBasic = QuantityPropsBasic> = {
    /** Current quantity value. */
    quantity?: NumberOrString;
    /** Additional attributes forwarded to Quantity. */
    quantityAttrs?: ConstrBind<Quantity>;
};