// md5:f07ae9941301b9b781acdeb5d1f45633 true
import type { NumberOrString } from '@dxtmisha/functional';
export type InputPropsToken = {};
/** Basic properties for the Input component. @keywords input, properties, mask, field */
export type InputPropsBasic<Mask extends MaskPropsBasic = MaskPropsBasic, Icon extends IconPropsBasic = IconPropsBasic, Field extends FieldPropsBasic = FieldPropsBasic, FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = Omit<MaskPropsInclude<Mask>, 'modelValue' | 'onUpdate:value' | 'onUpdate:modelValue' | 'value'> & FieldPropsInclude<Icon, Field, FieldLabel, FieldMessage, FieldCounter, Progress> & FieldInputProps<NumberOrString> & TextEntriesMatchPropsInclude & TextHidePropsInclude & TextShowPropsInclude;
export type InputProps = InputPropsBasic & InputPropsToken;
/** Default properties for the Input component. @keywords input, defaults */
export declare const defaultsInput: {
    type: string;
    autocomplete: string;
    arrow: string;
    maskVisible: boolean;
};