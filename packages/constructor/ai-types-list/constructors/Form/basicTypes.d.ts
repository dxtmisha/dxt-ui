// md5:c75649a5186160a3eb4059bd957b4483 true
/** Form child element record. @keywords form element item record */
export type FormElementItem<T = any> = FieldBasicExpose<T> & {
    id?: string;
    name: string;
    data?: FieldValidationItem<T>;
};
/** Callback function for registering a form element. @keywords form register callback */
export type FormElementRegister<T = any> = (element: FormElementItem<T>) => void;
/** Form element registration context. @keywords form registration context */
export type FormElementRegistration<T = any> = {
    getValue: (name: string) => any;
    register: FormElementRegister<T>;
    unregister?: (id: string) => void;
    updateData: (id: string, data?: FieldValidationItem<T>, event?: InputEvent) => void;
};
export type FormElementsData<T = any> = Record<string, FieldValidationItem<T>>;
export type FormElementsValues = Record<string, any>;
export type FormEnctype = 'application/x-www-form-urlencoded' | 'multipart/form-data' | 'text/plain' | string;
export type FormMethod = 'get' | 'post' | 'dialog' | string;
export type FormTarget = '_self' | '_blank' | '_parent' | '_top' | string;
/** Injection key name for form element registration. @keywords form element provide inject */
export declare const FORM_NAME_ELEMENT = "form-element";