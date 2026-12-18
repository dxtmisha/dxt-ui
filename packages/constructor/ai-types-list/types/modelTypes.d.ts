// md5:058525acda5cbd2a40ea3f692106fcea true
/** Event signatures for v-model value updates @keywords model, emits, update, value */
export type ModelEmits<Value = string> = {
    'update:value': [value: Value];
    'update:modelValue': [value: Value];
};
/** Event signatures for v-model country updates @keywords model, emits, country */
export type ModelEmitsCountry<Value = string> = {
    'update:country': [value: Value];
    'update:modelCountry': [value: Value];
};
/** Event signatures for v-model phone digits updates @keywords model, emits, digits */
export type ModelEmitsDigits<Value = string | undefined> = {
    'update:digits': [value: Value];
    'update:modelDigits': [value: Value];
};
/** Event signatures for v-model E.164 phone number updates @keywords model, emits, e164 */
export type ModelEmitsE164<Value = string | undefined> = {
    'update:e164': [value: Value];
    'update:modelE164': [value: Value];
};
/** Event signatures for v-model files updates @keywords model, emits, files */
export type ModelEmitsFiles<Value = FileList | undefined> = {
    'update:files': [value: Value];
    'update:modelFiles': [value: Value];
};
/** Event signatures for v-model open state updates @keywords model, emits, open */
export type ModelEmitsOpen<Value = boolean> = {
    'update:open': [value: Value];
    'update:modelOpen': [value: Value];
};
/** Event signatures for v-model selected value updates @keywords model, emits, selected */
export type ModelEmitsSelected<Value = string> = {
    'update:selected': [value: Value];
    'update:modelSelected': [value: Value];
};
/** Props for v-model value binding @keywords model, props, v-model, value */
export type ModelProps<Value = string, EmitsValue = Value> = {
    'modelValue'?: Value;
    'onUpdate:value'?: (value: EmitsValue) => void;
    'onUpdate:modelValue'?: (value: EmitsValue) => void;
};
/** Props for v-model country binding @keywords model, props, v-model, country */
export type ModelPropsCountry<Value = string, EmitsValue = Value> = {
    'country'?: Value;
    'modelCountry'?: Value;
    'onUpdate:country'?: (value: EmitsValue) => void;
    'onUpdate:modelCountry'?: (value: EmitsValue) => void;
};
/** Props for v-model:digits binding @keywords model, props, v-model, digits */
export type ModelPropsDigits<Value = string | undefined, EmitsValue = Value> = {
    'digits'?: Value;
    'modelDigits'?: Value;
    'onUpdate:digits'?: (value: EmitsValue) => void;
    'onUpdate:modelDigits'?: (value: EmitsValue) => void;
};
/** Props for v-model:e164 binding @keywords model, props, v-model, e164 */
export type ModelPropsE164<Value = string | undefined, EmitsValue = Value> = {
    'e164'?: Value;
    'modelE164'?: Value;
    'onUpdate:e164'?: (value: EmitsValue) => void;
    'onUpdate:modelE164'?: (value: EmitsValue) => void;
};
/** Props for v-model files binding @keywords model, props, v-model, files */
export type ModelPropsFiles<Value = FileList | undefined, EmitsValue = Value> = {
    'files'?: Value;
    'modelFiles'?: Value;
    'onUpdate:files'?: ((value: EmitsValue) => void) | (((value: EmitsValue) => void)[]);
    'onUpdate:modelFiles'?: ((value: EmitsValue) => void) | (((value: EmitsValue) => void)[]);
};
/** Props for v-model open state binding @keywords model, props, v-model, open */
export type ModelPropsOpen<Value = boolean, EmitsValue = Value> = {
    'modelOpen'?: Value;
    'onUpdate:open'?: (value: EmitsValue) => void;
    'onUpdate:modelOpen'?: (value: EmitsValue) => void;
};
/** Props for v-model selected value binding @keywords model, props, v-model, selected */
export type ModelPropsSelected<Value = string, EmitsValue = Value> = {
    'modelSelected'?: Value;
    'onUpdate:selected'?: (value: EmitsValue) => void;
    'onUpdate:modelSelected'?: (value: EmitsValue) => void;
};