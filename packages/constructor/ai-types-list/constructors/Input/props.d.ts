// md5:bc888e988cd7688db24d6142164f816e true
import type { NumberOrString } from '@dxtmisha/functional';
type InputPropsToken = {};
/** Basic properties for Input component. @keywords input properties base */
export type InputPropsBasic<Mask extends MaskPropsBasic = MaskPropsBasic, Icon extends IconPropsBasic = IconPropsBasic, Field extends FieldPropsBasic = FieldPropsBasic, FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = Omit<MaskPropsInclude<Mask>, 'modelValue' | 'onUpdate:value' | 'onUpdate:modelValue' | 'value'> & FieldPropsInclude<Icon, Field, FieldLabel, FieldMessage, FieldCounter, Progress> & FieldInputProps<NumberOrString> & TextEntriesMatchPropsInclude & TextHidePropsInclude & TextShowPropsInclude;
export type InputProps = InputPropsBasic & InputPropsToken;
/** Default values for Input component properties. @keywords input defaults */
export declare const defaultsInput: {
    type: string;
    autocomplete: string;
    arrow: string;
    maskVisible: boolean;
};