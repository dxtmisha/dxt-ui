// md5:f48f4a5da3ce13fb67e519a57431903a true
/** Handles v-model updates; Vue merges multiple listeners into an array. @keywords v-model update handler */
export type ModelUpdateHandler<Value> = ((value: Value) => void) | ((value: Value) => void)[];
/** Event signatures for model value updates. @keywords emits model update value */
export type ModelEmits<Value = string> = {
    'update:value': [value: Value];
    'update:modelValue': [value: Value];
};
/** Event signatures for compact model updates. @keywords emits compact model update */
export type ModelEmitsCompact<Value = boolean> = {
    'update:compact': [value: Value];
    'update:modelCompact': [value: Value];
};
/** Event signatures for country model updates. @keywords emits country model update */
export type ModelEmitsCountry<Value = string> = {
    'update:country': [value: Value];
    'update:modelCountry': [value: Value];
};
/** Event signatures for digits model updates. @keywords emits digits model update */
export type ModelEmitsDigits<Value = string | undefined> = {
    'update:digits': [value: Value];
    'update:modelDigits': [value: Value];
};
/** Event signatures for E.164 model updates. @keywords emits e164 model update */
export type ModelEmitsE164<Value = string | undefined> = {
    'update:e164': [value: Value];
    'update:modelE164': [value: Value];
};
/** Event signatures for files model updates. @keywords emits files model update */
export type ModelEmitsFiles<Value = FileList | undefined> = {
    'update:files': [value: Value];
    'update:modelFiles': [value: Value];
};
/** Event signatures for menu model updates. @keywords emits menu model update */
export type ModelEmitsMenu<Value = string | undefined> = {
    'update:menu': [value: Value];
    'update:modelMenu': [value: Value];
};
/** Event signatures for open model updates. @keywords emits open model update */
export type ModelEmitsOpen<Value = boolean> = {
    'update:open': [value: Value];
    'update:modelOpen': [value: Value];
};
/** Event signatures for selected model updates. @keywords emits selected model update */
export type ModelEmitsSelected<Value = string> = {
    'update:selected': [value: Value];
    'update:modelSelected': [value: Value];
};
/** Props for v-model value binding. @keywords props v-model value modelValue */
export type ModelProps<Value = string, EmitsValue = Value> = {
    'modelValue'?: Value;
    'onUpdate:value'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelValue'?: ModelUpdateHandler<EmitsValue>;
};
/** Props for compact v-model binding. @keywords props v-model compact modelCompact */
export type ModelPropsCompact<Value = boolean, EmitsValue = Value> = {
    'modelCompact'?: Value;
    'onUpdate:compact'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelCompact'?: ModelUpdateHandler<EmitsValue>;
};
/** Props for country v-model binding. @keywords props v-model country modelCountry */
export type ModelPropsCountry<Value = string, EmitsValue = Value> = {
    'country'?: Value;
    'modelCountry'?: Value;
    'onUpdate:country'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelCountry'?: ModelUpdateHandler<EmitsValue>;
};
/** Props for digits v-model binding. @keywords props v-model digits modelDigits */
export type ModelPropsDigits<Value = string | undefined, EmitsValue = Value> = {
    'digits'?: Value;
    'modelDigits'?: Value;
    'onUpdate:digits'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelDigits'?: ModelUpdateHandler<EmitsValue>;
};
/** Props for E.164 v-model binding. @keywords props v-model e164 modelE164 */
export type ModelPropsE164<Value = string | undefined, EmitsValue = Value> = {
    'e164'?: Value;
    'modelE164'?: Value;
    'onUpdate:e164'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelE164'?: ModelUpdateHandler<EmitsValue>;
};
/** Props for files v-model binding. @keywords props v-model files modelFiles */
export type ModelPropsFiles<Value = FileList | undefined, EmitsValue = Value> = {
    'files'?: Value;
    'modelFiles'?: Value;
    'onUpdate:files'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelFiles'?: ModelUpdateHandler<EmitsValue>;
};
/** Props for menu v-model binding. @keywords props v-model menu modelMenu */
export type ModelPropsMenu<Value = string | undefined, EmitsValue = Value> = {
    'modelMenu'?: Value;
    'onUpdate:menu'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelMenu'?: ModelUpdateHandler<EmitsValue>;
};
/** Props for open v-model binding. @keywords props v-model open modelOpen */
export type ModelPropsOpen<Value = boolean, EmitsValue = Value> = {
    'modelOpen'?: Value;
    'onUpdate:open'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelOpen'?: ModelUpdateHandler<EmitsValue>;
};
/** Props for selected v-model binding. @keywords props v-model selected modelSelected */
export type ModelPropsSelected<Value = string, EmitsValue = Value> = {
    'modelSelected'?: Value;
    'onUpdate:selected'?: ModelUpdateHandler<EmitsValue>;
    'onUpdate:modelSelected'?: ModelUpdateHandler<EmitsValue>;
};