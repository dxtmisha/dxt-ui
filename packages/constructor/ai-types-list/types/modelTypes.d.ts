// md5:9f2182d73a2614071d86904eedaed81d true
/** Handler for v-model updates; Vue merges it into an array when the consumer also listens to the same event. @keywords model update handler v-model callback */
export type ModelUpdateHandler<Value> = ((value: Value) => void) | ((value: Value) => void)[];
/** Event signatures for value model updates. @keywords model emits value update:value update:modelValue */
export type ModelEmits<Value = string> = {
    'update:value': [value: Value];
    'update:modelValue': [value: Value];
};
/** Event signatures for country model updates. @keywords country emits update:country update:modelCountry */
export type ModelEmitsCountry<Value = string> = {
    'update:country': [value: Value];
    'update:modelCountry': [value: Value];
};
/** Event signatures for digits model updates. @keywords digits emits update:digits update:modelDigits phone */
export type ModelEmitsDigits<Value = string | undefined> = {
    'update:digits': [value: Value];
    'update:modelDigits': [value: Value];
};
/** Event signatures for E.164 model updates. @keywords e164 emits update:e164 update:modelE164 phone */
export type ModelEmitsE164<Value = string | undefined> = {
    'update:e164': [value: Value];
    'update:modelE164': [value: Value];
};
/** Event signatures for files model updates. @keywords files emits update:files update:modelFiles upload */
export type ModelEmitsFiles<Value = FileList | undefined> = {
    'update:files': [value: Value];
    'update:modelFiles': [value: Value];
};
/** Event signatures for open model updates. @keywords open emits update:open update:modelOpen */
export type ModelEmitsOpen<Value = boolean> = {
    'update:open': [value: Value];
    'update:modelOpen': [value: Value];
};
/** Event signatures for selected model updates. @keywords selected emits update:selected update:modelSelected */
export type ModelEmitsSelected<Value = string> = {
    'update:selected': [value: Value];
    'update:modelSelected': [value: Value];
};
/** Props for model value bound with v-model. @keywords model props v-model modelValue */
export type ModelProps<Value = string, EmitsValue = Value> = {
    'modelValue'?: Value;
    'onUpdate:value'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelValue'?: ModelUpdateHandler<EmitsValue>;
};
/** Props for model country bound with v-model. @keywords country props v-model modelCountry */
export type ModelPropsCountry<Value = string, EmitsValue = Value> = {
    'country'?: Value;
    'modelCountry'?: Value;
    'onUpdate:country'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelCountry'?: ModelUpdateHandler<EmitsValue>;
};
/** Props for model digits bound with v-model:digits. @keywords digits props v-model modelDigits phone */
export type ModelPropsDigits<Value = string | undefined, EmitsValue = Value> = {
    'digits'?: Value;
    'modelDigits'?: Value;
    'onUpdate:digits'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelDigits'?: ModelUpdateHandler<EmitsValue>;
};
/** Props for model E.164 bound with v-model:e164. @keywords e164 props v-model modelE164 phone */
export type ModelPropsE164<Value = string | undefined, EmitsValue = Value> = {
    'e164'?: Value;
    'modelE164'?: Value;
    'onUpdate:e164'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelE164'?: ModelUpdateHandler<EmitsValue>;
};
/** Props for model files bound with v-model. @keywords files props v-model modelFiles upload */
export type ModelPropsFiles<Value = FileList | undefined, EmitsValue = Value> = {
    'files'?: Value;
    'modelFiles'?: Value;
    'onUpdate:files'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelFiles'?: ModelUpdateHandler<EmitsValue>;
};
/** Props for model open state bound with v-model. @keywords open props v-model modelOpen */
export type ModelPropsOpen<Value = boolean, EmitsValue = Value> = {
    'modelOpen'?: Value;
    'onUpdate:open'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelOpen'?: ModelUpdateHandler<EmitsValue>;
};
/** Props for model selected value bound with v-model. @keywords selected props v-model modelSelected */
export type ModelPropsSelected<Value = string, EmitsValue = Value> = {
    'modelSelected'?: Value;
    'onUpdate:selected'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelSelected'?: ModelUpdateHandler<EmitsValue>;
};