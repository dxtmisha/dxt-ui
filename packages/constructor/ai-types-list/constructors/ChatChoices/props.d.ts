// md5:7355d1bcf670ca9e37b2ab1aa6d5653f true
type ChatChoicesPropsToken = {
    disabled?: boolean;
    mode?: 'single' | 'multiple' | 'confirm';
    resolved?: boolean;
    compact?: boolean;
};
/** Base properties of the ChatChoices component. @keywords chat choices props options selection question */
export type ChatChoicesPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic> = ButtonPropsInclude<Button> & IconPropsInclude<Icon> & ModelProps<ChatChoicesValue> & SkeletonPropsInclude & TextCancelPropsInclude & TextConfirmPropsInclude & TextSelectItemPropsInclude & {
    /** Optional question heading above options. @keywords question heading title */
    question?: string;
    /** Optional supporting description below question. @keywords description subtitle hint */
    description?: string;
    /** Selectable answer options. @keywords options choices answers */
    options?: ChatChoiceOption[];
    /** Controlled or initial selected value. @keywords value selected model */
    value?: ChatChoicesValue;
    /** Submit immediately on option click in single mode. @keywords autoSubmit submit single */
    autoSubmit?: boolean;
    /** Show button to enter custom reply. @keywords allowCustom custom reply */
    allowCustom?: boolean;
    /** Label for custom reply button. @keywords customLabel custom reply label */
    customLabel?: string;
    /** Label for confirm action button. @keywords confirmLabel confirm label */
    confirmLabel?: string;
    /** Label for cancel action button. @keywords cancelLabel cancel label */
    cancelLabel?: string;
    /** Icon shown on selected options as non-color cue. @keywords iconSelected selected icon */
    iconSelected?: IconValue<Icon>;
};
export type ChatChoicesProps = ChatChoicesPropsBasic & ChatChoicesPropsToken;
/** Default ChatChoices props. @keywords defaults chat choices */
export declare const defaultsChatChoices: ChatChoicesProps;