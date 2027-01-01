// md5:6b0847469f0991b8dc585b268bbfd9a0 true
type FormPropsToken = {};
export type FormPropsBasic = ModelProps<FormElementsValues> & {
    /** Form value. @keywords value form data model */
    value?: FormElementsValues;
    /** Use native form elements when true, custom ones otherwise. @keywords native form elements mode */
    native?: boolean;
    /** Prevents native browser form submission while still emitting the submit event. @keywords preventSubmit submit native */
    preventSubmit?: boolean;
    /** Form submission URL. @keywords action url submit endpoint */
    action?: string;
    /** HTTP method for form submission. @keywords method http submit */
    method?: FormMethod;
    /** Encoding type for form data. @keywords enctype encoding form data */
    enctype?: FormEnctype;
    /** Target browsing context for form submission. @keywords target browsing context submit */
    target?: FormTarget;
    /** Autocomplete behavior for form elements. @keywords autocomplete form */
    autocomplete?: string;
};
/** Incoming component properties. @keywords props form */
export type FormProps = FormPropsBasic & FormPropsToken;
/** Default property values. @keywords defaults form */
export declare const defaultsForm: {};