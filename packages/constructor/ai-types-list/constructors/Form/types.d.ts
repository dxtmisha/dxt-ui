// md5:aadda5d52e7d0fd48e3eb7fb9d0bda97 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type FormComponents = {};
/** Form event definitions @keywords form, emits, events */
export type FormEmits = ModelEmits<FormElementsValues> & {
    /** Emitted on form input @keywords input, event */
    input: [
        event: InputEvent | Event,
        data: FormElementsData,
        values: FormElementsValues
    ];
    /** Emitted on form input with data and values only @keywords inputLite, input */
    inputLite: [
        data: FormElementsData,
        values: FormElementsValues
    ];
    /** Emitted on form input with values only @keywords inputValues, input */
    inputValues: [
        values: FormElementsValues
    ];
    /** Emitted on form change @keywords change, event */
    change: [
        event: InputEvent | Event,
        data: FormElementsData,
        values: FormElementsValues
    ];
    /** Emitted on form change with data and values only @keywords changeLite, change */
    changeLite: [
        data: FormElementsData,
        values: FormElementsValues
    ];
    /** Emitted on form change with values only @keywords changeValues, change */
    changeValues: [
        values: FormElementsValues
    ];
    /** Emitted when the form is reset @keywords reset, event */
    reset: [
        event: Event
    ];
    /** Emitted when the form is submitted @keywords submit, event */
    submit: [
        event: SubmitEvent
    ];
};
/** Exposed form methods and properties @keywords form, expose, api */
export interface FormExpose extends ConstrExpose<HTMLFormElement, object> {
    /** Checks whether the form satisfies validation constraints @keywords checkValidity, validate, validation */
    checkValidity(): boolean;
    /** Returns the current form values @keywords getValues, values, form */
    getValues(): FormElementsValues;
    /** Resets the form to its initial state @keywords reset, clear, form */
    reset(): void;
    /** Sets the value of a single form field @keywords set, field, value */
    set(name: string, value: unknown): void;
    /** Sets values for specified form fields @keywords setValues, fields, update */
    setValues(values: FormElementsValues): void;
    /** Sets values for all form fields and clears omitted ones @keywords setValuesAll, fields, replace */
    setValuesAll(values: FormElementsValues): void;
    /** Submits the form @keywords submit, form */
    submit(): void;
}
/** Available form component slots @keywords form, slots */
export interface FormSlots {
    /** Header slot for form title or top controls @keywords header, slot */
    header?(props: any): any;
    /** Default slot for form content and input elements @keywords default, slot, content */
    default?(props: any): any;
    /** Footer slot for form actions and buttons @keywords footer, slot, actions */
    footer?(props: any): any;
}
export type FormClasses = {
    main: ConstrClass;
};