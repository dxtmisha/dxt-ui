// md5:b1d58e7c27d9c6442820548d51b14b86 true
import type { ConstrBind } from '@dxtmisha/functional';
/** Selection mode for ChatChoices: single, multiple, or confirm. @keywords chat choice selection mode single multiple confirm */
export type ChatChoicesMode = 'single' | 'multiple' | 'confirm';
/** Selected choice value: single, multiple, or empty. @keywords chat choices value */
export type ChatChoicesValue = string | string[] | undefined;
/** Single selectable answer option presented by an AI assistant or operator. @keywords chat choice option answer */
export interface ChatChoiceOption {
    /** Unique option value */
    value: string;
    /** Visible option label */
    label: string;
    /** Optional helper description under label */
    description?: string;
    /** Optional leading icon name */
    icon?: string;
    /** Whether option is disabled */
    disabled?: boolean;
    /** Marks option as recommended */
    recommended?: boolean;
}
/** Scoped data exposed to ChatChoices question and actions slots. @keywords chat choices slot question actions */
export interface ChatChoicesSlotData {
    /** Currently selected option values */
    selected: string[];
    /** Currently selected option objects */
    selectedOptions: ChatChoiceOption[];
    /** Active selection mode */
    mode: ChatChoicesMode;
    /** Whether the prompt is resolved */
    resolved: boolean;
    /** Whether control is disabled */
    disabled: boolean;
    /** Whether submission is available */
    canSubmit: boolean;
    /** Programmatically submits current selection */
    submit: () => void;
    /** Programmatically triggers cancel */
    cancel: () => void;
}
/** Scoped data exposed to the custom option slot. @keywords chat choices option slot */
export interface ChatChoicesOptionSlotData {
    /** Option item data */
    option: ChatChoiceOption;
    /** Option index in list */
    index: number;
    /** Whether option is selected */
    selected: boolean;
    /** Whether option is disabled */
    disabled: boolean;
    /** Whether whole prompt is resolved */
    resolved: boolean;
    /** Toggles or selects this option */
    select: () => void;
}
/** Dependency registration type for parent components embedding ChatChoices. @keywords chat choices component include */
export type ChatChoicesComponentInclude = {
    /** ChatChoices component configuration */
    chatChoices?: object;
};
/** Props for embedding ChatChoices attributes inside another component. @keywords chat choices props include */
export type ChatChoicesPropsInclude<Choices extends ChatChoicesPropsBasic = ChatChoicesPropsBasic> = {
    /** Bound attributes passed directly to ChatChoices */
    chatChoicesAttrs?: ConstrBind<Choices>;
};