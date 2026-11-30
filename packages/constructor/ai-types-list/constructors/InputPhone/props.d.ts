// md5:71e18a7be89fb9aeb89e48a62085204c true
import type { ConstrBind } from '@dxtmisha/functional';
type InputPhonePropsToken = {};
/** Basic properties for InputPhone component. @keywords input, phone, props, configuration */
export type InputPhonePropsBasic<InputPhoneDialCode extends InputPhoneDialCodePropsBasic = InputPhoneDialCodePropsBasic, Mask extends MaskPropsBasic = MaskPropsBasic, Icon extends IconPropsBasic = IconPropsBasic, Field extends FieldPropsBasic = FieldPropsBasic, FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = InputPhoneDialCodePropsInclude<InputPhoneDialCode> & Omit<FieldPropsInclude<Icon, Field, FieldLabel, FieldMessage, FieldCounter, Progress>, 'caption' | 'counterShow'> & FieldInputPhoneProps & ModelPropsCountry & ModelPropsDigits & ModelPropsE164 & TextInvalidPhonePropsInclude & {
  /** Default country code. @keywords country, default */
  countryDefault?: string;
  /** Disables country selection while keeping the flag visible. @keywords country, readonly, flag */
  countryReadonly?: boolean;
  /** Disables dynamic country detection by phone number. @keywords country, auto-detection, block */
  countryBlock?: boolean;
  /** Output format mode for v-model and value retrieval. @keywords format, output, v-model */
  formatOutput?: InputPhoneFormatOutput;
  /** Country pattern map or custom phone validation rule. @keywords phone, pattern, validation */
  phoneMatch?: InputPhoneMatch;
  /** Additional attributes for the input mask. @keywords mask, attributes */
  maskAttrs?: ConstrBind<Mask>;
};
/** Input properties for InputPhone component. @keywords phone, props */
export type InputPhoneProps = InputPhonePropsBasic & InputPhonePropsToken;
/** Default property values for InputPhone component. @keywords defaults, phone */
export declare const defaultsInputPhone: {
  autocomplete: string;
  formatOutput: InputPhoneFormatOutput;
};