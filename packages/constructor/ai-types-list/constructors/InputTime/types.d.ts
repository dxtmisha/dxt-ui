// md5:48142364c988a41bd5cce116b5e440ef true
export type InputTimeComponents = FieldComponentInclude & TimePickerComponentInclude & WindowComponentInclude;
export type InputTimeEmits = FieldBasicEmits<string> & WindowEmitsInclude & {
    /** Emitted when time selection is confirmed. @keywords confirm time selection event */
    confirm: [value: string | undefined];
    /** Emitted when time selection is cancelled. @keywords cancel time selection event */
    cancel: [];
};
export interface InputTimeExpose extends FieldBasicExpose<string>, WindowExposeInclude {
    /** Moves keyboard focus to the time input. @keywords focus time input */
    toFocus(): void;
}
export type InputTimeSlots = FieldSlotsInclude & Pick<TimePickerSlots, 'header' | 'footer'>;
export type InputTimeClasses = {
    /** Root element classes. @keywords root classes */
    main: ConstrClass;
    input: string;
    picker: string;
};