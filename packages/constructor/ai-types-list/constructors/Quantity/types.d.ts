// md5:c9fc5122df2fecd7d597cb3a4b75316b true
/** Component includes required for the Quantity functionality @keywords components includes dependencies */
export type QuantityComponents = ButtonComponentInclude & FormattedNumberComponentInclude & MaskComponentInclude;
/** Emitted events for quantity value changes @keywords emits events quantity change add increment decrement remove */
export type QuantityEmits = ModelEmits<number> & {
    /** Emitted on any committed quantity change @keywords change commit */
    change: [value: number, data: QuantityEventData];
    /** Emitted when quantity transitions from zero to positive @keywords add */
    add: [value: number, data: QuantityEventData];
    /** Emitted when quantity is incremented @keywords increment */
    increment: [value: number, data: QuantityEventData];
    /** Emitted when quantity is decremented @keywords decrement */
    decrement: [value: number, data: QuantityEventData];
    /** Emitted when quantity drops to zero @keywords remove zero */
    remove: [value: number, data: QuantityEventData];
};
/** Public exposed methods of the Quantity component @keywords expose api methods */
export interface QuantityExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Returns the current numeric value @keywords get value */
    getValue: () => number;
    /** Sets the quantity to a clamped value @keywords set value */
    setValue: (value: number) => number;
    /** Adds the initial quantity when currently zero @keywords add initial */
    add: () => number;
    /** Increments the quantity by one step @keywords increment step */
    increment: () => number;
    /** Decrements the quantity or removes it at the threshold @keywords decrement remove threshold */
    decrement: () => number;
    /** Resets the quantity to zero when removable @keywords remove reset zero */
    remove: () => number;
    /** Moves focus to the primary interactive control @keywords focus */
    focus: () => void;
}
/** Available slots for the Quantity component @keywords slots */
export interface QuantitySlots {
    /** Additional content appended to the root @keywords default slot */
    default?(props: QuantitySlotData): any;
    /** Replaces the collapsed add-to-cart button @keywords add slot */
    add?(props: QuantitySlotData): any;
    /** Replaces the decrement/delete button @keywords decrement delete slot */
    decrement?(props: QuantitySlotData): any;
    /** Replaces the prefix element @keywords prefix slot */
    prefix?(props: QuantitySlotData): any;
    /** Replaces the non-editable value display @keywords value display slot */
    value?(props: QuantitySlotData): any;
    /** Replaces the suffix element @keywords suffix slot */
    suffix?(props: QuantitySlotData): any;
    /** Replaces the increment button @keywords increment slot */
    increment?(props: QuantitySlotData): any;
}
/** CSS class map for Quantity component parts @keywords classes styles */
export type QuantityClasses = {
    /** Root element classes @keywords main root */
    main: ConstrClass;
    add: string;
    decrement: string;
    value: string;
    prefix: string;
    input: string;
    mask: string;
    suffix: string;
    increment: string;
};