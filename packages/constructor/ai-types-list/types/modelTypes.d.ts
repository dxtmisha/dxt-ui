// md5:9107455f2b586728475b43785c045798 true
/** Event signatures for v-model value updates @keywords emits, v-model, value, update */
export type ModelEmits<Value = string> = {
    'update:value': [value: Value];
    'update:modelValue': [value: Value];
};
/** Event signatures for v-model country updates @keywords emits, v-model, country, update */
export type ModelEmitsCountry<Value = string> = {
    'update:country': [value: Value];
    'update:modelCountry': [value: Value];
};
/** Event signatures for v-model phone digits updates @keywords emits, v-model, digits, phone, update */
export type ModelEmitsDigits<Value = string | undefined> = {
    'update:digits': [value: Value];
    'update:modelDigits': [value: Value];
};
/** Event signatures for v-model E.164 phone number updates @keywords emits, v-model, e164, phone, update */
export type ModelEmitsE164<Value = string | undefined> = {
    'update:e164': [value: Value];
    'update:modelE164': [value: Value];
};
/** Event signatures for v-model files updates @keywords emits, v-model, files, FileList, update */
export type ModelEmitsFiles<Value = FileList | undefined> = {
    'update:files': [value: Value];
    'update:modelFiles': [value: Value];
};
/** Event signatures for v-model open state updates @keywords emits, v-model, open, toggle, update */
export type ModelEmitsOpen<Value = boolean> = {
    'update:open': [value: Value];
    'update:modelOpen': [value: Value];
};
/** Event signatures for v-model selected value updates @keywords emits, v-model, selected, selection, update */
export type ModelEmitsSelected<Value = string> = {
    'update:selected': [value: Value];
    'update:modelSelected': [value: Value];
};
/** Props for v-model value binding @keywords props, v-model, modelValue, value */
export type ModelProps<Value = string> = {
    'modelValue'?: Value;
    'onUpdate:value'?: (value: Value) => void;
    'onUpdate:modelValue'?: (value: Value) => void;
};
/** Props for v-model country binding @keywords props, v-model, country, modelCountry */
export type ModelPropsCountry<Value = string> = {
    'country'?: Value;
    'modelCountry'?: Value;
    'onUpdate:country'?: (value: Value) => void;
    'onUpdate:modelCountry'?: (value: Value) => void;
};
/** Props for v-model:digits phone binding @keywords props, v-model, digits, modelDigits, phone */
export type ModelPropsDigits<Value = string | undefined> = {
    'digits'?: Value;
    'modelDigits'?: Value;
    'onUpdate:digits'?: (value: Value) => void;
    'onUpdate:modelDigits'?: (value: Value) => void;
};
/** Props for v-model:e164 phone binding @keywords props, v-model, e164, modelE164, phone */
export type ModelPropsE164<Value = string | undefined> = {
    'e164'?: Value;
    'modelE164'?: Value;
    'onUpdate:e164'?: (value: Value) => void;
    'onUpdate:modelE164'?: (value: Value) => void;
};
/** Props for v-model files binding @keywords props, v-model, files, modelFiles, FileList */
export type ModelPropsFiles<Value = FileList | undefined> = {
    'files'?: Value;
    'modelFiles'?: Value;
    'onUpdate:files'?: ((value: Value) => void) | (((value: Value) => void)[]);
    'onUpdate:modelFiles'?: ((value: Value) => void) | (((value: Value) => void)[]);
};
/** Props for v-model open state binding @keywords props, v-model, open, modelOpen */
export type ModelPropsOpen<Value = boolean> = {
    'modelOpen'?: Value;
    'onUpdate:open'?: (value: Value) => void;
    'onUpdate:modelOpen'?: (value: Value) => void;
};
/** Props for v-model selected value binding @keywords props, v-model, selected, modelSelected */
export type ModelPropsSelected<Value = string> = {
    'modelSelected'?: Value;
    'onUpdate:selected'?: (value: Value) => void;
    'onUpdate:modelSelected'?: (value: Value) => void;
};