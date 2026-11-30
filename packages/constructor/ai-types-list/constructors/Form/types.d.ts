// md5:c38f799cbda34306113626bc1944381b true
import type { ConstrClass } from '@dxtmisha/functional';
export type FormComponents = {};
export type FormEmits = ModelEmits<FormElementsValues> & {
    /** Form input event with native event, element data, and values. @keywords form, input, event */
    input: [event: InputEvent | Event, data: FormElementsData, values: FormElementsValues];
    /** Form input event without native event object. @keywords form, input, lite */
    inputLite: [data: FormElementsData, values: FormElementsValues];
    /** Form input event emitting updated values. @keywords form, input, values */
    inputValues: [values: FormElementsValues];
    /** Form change event with native event, element data, and values. @keywords form, change, event */
    change: [event: InputEvent | Event, data: FormElementsData, values: FormElementsValues];
    /** Form change event without native event object. @keywords form, change, lite */
    changeLite: [data: FormElementsData, values: FormElementsValues];
    /** Form change event emitting updated values. @keywords form, change, values */
    changeValues: [values: FormElementsValues];
    /** Form reset event. @keywords form, reset, event */
    reset: [event: Event];
    /** Form submission event. @keywords form, submit, event */
    submit: [event: SubmitEvent];
};
export interface FormExpose {
    /** Checks whether the form satisfies validation constraints. @keywords validate, validity, check */
    checkValidity(): boolean;
    /** Returns current form values. @keywords values, get, elements */
    getValues(): FormElementsValues;
    /** Resets the form to its initial state. @keywords reset, clear */
    reset(): void;
    /** Sets the value of a specific form field by name. @keywords set, field, value */
    set(name: string, value: unknown): void;
    /** Updates multiple form field values. @keywords set, values */
    setValues(values: FormElementsValues): void;
    /** Sets values for all form fields and clears omitted fields. @keywords set, values, all */
    setValuesAll(values: FormElementsValues): void;
    /** Submits the form programmatically. @keywords submit, form */
    submit(): void;
}
export interface FormSlots {
    /** Header slot for form title or top controls. @keywords slot, header */
    header?(props: any): any;
    /** Default slot for form content and input elements. @keywords slot, default, content */
    default?(props: any): any;
    /** Footer slot for form actions and buttons. @keywords slot, footer, actions */
    footer?(props: any): any;
}
export type FormClasses = {
    main: ConstrClass;
};