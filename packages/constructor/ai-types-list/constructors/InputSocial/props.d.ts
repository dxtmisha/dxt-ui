// md5:31ce5e93d748a20ef0a5c8174e3131cd true
import type { InputSocialTypeValue } from '@dxtmisha/media';
export type InputSocialPropsToken = {};
/** Basic properties for InputSocial component @keywords input, social, properties */
export type InputSocialPropsBasic<Mask extends MaskPropsBasic = MaskPropsBasic, Icon extends IconPropsBasic = IconPropsBasic, Field extends FieldPropsBasic = FieldPropsBasic, FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = MaskPropsInclude<Mask> & FieldPropsInclude<Icon, Field, FieldLabel, FieldMessage, FieldCounter, Progress> & FieldInputSocialProps & {
    /** Type of social network */
    socialType?: InputSocialTypeValue;
    /** Custom icons dictionary for each social network */
    socialIcons?: Partial<Record<InputSocialTypeValue, string>>;
};
export type InputSocialProps = InputSocialPropsBasic & InputSocialPropsToken;
/** Default property values for InputSocial @keywords input, social, defaults */
export declare const defaultsInputSocial: {
    type: string;
    autocomplete: string;
    maskVisible: boolean;
};