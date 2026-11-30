// md5:31a6c0b25a4e20934cf0f207edf124ec true
/** Model update event signatures. @keywords v-model, emit, modelValue */
export type ModelEmits<Value = string> = {
    'update:value': [value: Value];
    'update:modelValue': [value: Value];
};
/** Country model update event signatures. @keywords v-model, emit, country */
export type ModelEmitsCountry<Value = string> = {
    'update:country': [value: Value];
    'update:modelCountry': [value: Value];
};
/** Phone digits model update event signatures. @keywords v-model, emit, digits */
export type ModelEmitsDigits<Value = string | undefined> = {
    'update:digits': [value: Value];
    'update:modelDigits': [value: Value];
};
/** E.164 phone format model update event signatures. @keywords v-model, emit, e164 */
export type ModelEmitsE164<Value = string | undefined> = {
    'update:e164': [value: Value];
    'update:modelE164': [value: Value];
};
/** Files model update event signatures. @keywords v-model, emit, files */
export type ModelEmitsFiles<Value = FileList | undefined> = {
    'update:files': [value: Value];
    'update:modelFiles': [value: Value];
};
/** Open state model update event signatures. @keywords v-model, emit, open */
export type ModelEmitsOpen<Value = boolean> = {
    'update:open': [value: Value];
    'update:modelOpen': [value: Value];
};
/** Selected item model update event signatures. @keywords v-model, emit, selected */
export type ModelEmitsSelected<Value = string> = {
    'update:selected': [value: Value];
    'update:modelSelected': [value: Value];
};
/** Model value props for v-model binding. @keywords v-model, props, modelValue */
export type ModelProps<Value = string> = {
    'modelValue'?: Value;
    'onUpdate:value'?: (value: Value) => void;
    'onUpdate:modelValue'?: (value: Value) => void;
};
/** Country props for v-model:country binding. @keywords v-model, props, country */
export type ModelPropsCountry<Value = string> = {
    'country'?: Value;
    'modelCountry'?: Value;
    'onUpdate:country'?: (value: Value) => void;
    'onUpdate:modelCountry'?: (value: Value) => void;
};
/** Phone digits props for v-model:digits binding. @keywords v-model, props, digits */
export type ModelPropsDigits<Value = string | undefined> = {
    'digits'?: Value;
    'modelDigits'?: Value;
    'onUpdate:digits'?: (value: Value) => void;
    'onUpdate:modelDigits'?: (value: Value) => void;
};
/** E.164 phone format props for v-model:e164 binding. @keywords v-model, props, e164 */
export type ModelPropsE164<Value = string | undefined> = {
    'e164'?: Value;
    'modelE164'?: Value;
    'onUpdate:e164'?: (value: Value) => void;
    'onUpdate:modelE164'?: (value: Value) => void;
};
/** File list props for v-model:files binding. @keywords v-model, props, files */
export type ModelPropsFiles<Value = FileList | undefined> = {
    'modelFiles'?: Value;
    'onUpdate:files'?: (value: Value) => void;
    'onUpdate:modelFiles'?: (value: Value) => void;
};
/** Open state props for v-model:open binding. @keywords v-model, props, open */
export type ModelPropsOpen<Value = boolean> = {
    'modelOpen'?: Value;
    'onUpdate:open'?: (value: Value) => void;
    'onUpdate:modelOpen'?: (value: Value) => void;
};
/** Selected item props for v-model:selected binding. @keywords v-model, props, selected */
export type ModelPropsSelected<Value = string> = {
    'modelSelected'?: Value;
    'onUpdate:selected'?: (value: Value) => void;
    'onUpdate:modelSelected'?: (value: Value) => void;
};