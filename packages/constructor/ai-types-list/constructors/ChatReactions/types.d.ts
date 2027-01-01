// md5:fa06de65e96c4ec1a68643e6f2b0f2b3 true
export type ChatReactionsComponents = ButtonComponentInclude & ChipComponentInclude;
export type ChatReactionsEmits = {
    /** A reaction was toggled; `selected` is the requested new state */
    select: [value: string, selected: boolean];
    /** The add button was pressed */
    add: [event: MouseEvent];
};
export interface ChatReactionsExpose extends ConstrExpose<HTMLDivElement, object> {}
/** Slot definitions for ChatReactions */
export interface ChatReactionsSlots {
    /** Content after the reactions, e.g. an emoji picker trigger */
    default?(): any;
}
/** CSS class map for ChatReactions */
export type ChatReactionsClasses = {
    /** Root element classes */
    main: ConstrClass;
    item: string;
    add: string;
};