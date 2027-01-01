// md5:aac76d8ddac018991936d138126e93c1 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type ChatChoicesComponents = ButtonComponentInclude & IconComponentInclude;
/** Available events for chat choices component. @keywords chat choices events emits select submit cancel custom */
export type ChatChoicesEmits = ModelEmits<ChatChoicesValue> & {
    /** Emitted when an option is clicked or toggled. @keywords select option toggle */
    select: [option: ChatChoiceOption, value: ChatChoicesValue];
    /** Emitted when the answer is confirmed. @keywords submit confirm answer */
    submit: [value: ChatChoicesValue, options: ChatChoiceOption[]];
    /** Emitted when the user cancels in confirm mode. @keywords cancel confirm */
    cancel: [];
    /** Emitted when the user chooses to enter a custom answer. @keywords custom answer input */
    custom: [];
};
/** Public methods exposed by chat choices component. @keywords chat choices expose methods */
export interface ChatChoicesExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Returns currently selected option values. @keywords get selected values */
    getSelected(): string[];
    /** Clears current selection. @keywords reset clear selection */
    reset(): void;
    /** Submits current selection if valid. @keywords submit confirm selection */
    submit(): void;
}
/** Available slots for chat choices component. @keywords chat choices slots question option actions */
export interface ChatChoicesSlots {
    /** Custom question header slot. @keywords question header slot */
    question?(props: ChatChoicesSlotData): any;
    /** Custom option content slot. @keywords option content slot */
    option?(props: ChatChoicesOptionSlotData): any;
    /** Custom actions footer slot. @keywords actions footer slot */
    actions?(props: ChatChoicesSlotData): any;
}
/** CSS class names for chat choices component. @keywords chat choices classes */
export type ChatChoicesClasses = {
    /** Root element classes. @keywords main root element */
    main: ConstrClass;
    question: string;
    description: string;
    list: string;
    option: string;
    optionIcon: string;
    optionContent: string;
    optionLabel: string;
    optionDescription: string;
    actions: string;
    custom: string;
};