// md5:b7df768a2c86de768b337a4248020cb4 true
/** Events emitted by Steps component. @keywords steps events change click */
export type StepsComponents = IconComponentInclude;
/** Events emitted by Steps component. @keywords steps events change click */
export type StepsEmits = ModelEmits<number> & {
    /** Emitted when active step index changes. @keywords change step index */
    change: [index: number, data: StepsEventData];
    /** Emitted when clickable step is activated. @keywords click step */
    click: [index: number, data: StepsEventData];
};
/** Exposed methods and properties of Steps component. @keywords steps expose current next previous */
export interface StepsExpose extends ConstrExpose<HTMLElement, object> {
    /** Returns current zero-based step index. @keywords get current step index */
    getCurrent: () => number;
    /** Sets active step index clamped to valid bounds. @keywords set current step index */
    setCurrent: (index: number) => number;
    /** Moves to next step. @keywords next step */
    next: () => number;
    /** Moves to previous step. @keywords previous step */
    previous: () => number;
}
/** Slots provided by Steps component. @keywords steps slots item indicator label description */
export interface StepsSlots {
    /** Additional content appended to root. @keywords default slot content */
    default?(): any;
    /** Custom full step item slot. @keywords item slot step */
    item?(props: StepsSlotData): any;
    /** Custom indicator slot. @keywords indicator slot */
    indicator?(props: StepsSlotData): any;
    /** Custom label slot. @keywords label slot */
    label?(props: StepsSlotData): any;
    /** Custom description slot. @keywords description slot */
    description?(props: StepsSlotData): any;
}
/** CSS class names for Steps component sub-elements. @keywords steps classes main list item button indicator number icon content label caption description connector */
export type StepsClasses = {
    main: ConstrClass;
    list: string;
    item: string;
    button: string;
    indicator: string;
    number: string;
    icon: string;
    content: string;
    label: string;
    caption: string;
    description: string;
    connector: string;
};