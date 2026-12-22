// md5:286f0e23f9b1f5bf891e2d3db18dd0b9 true
type InputSocialPropsToken = {}
/** InputSocial component props including social network type and custom icons. @keywords InputSocial props socialType socialIcons */
export type InputSocialPropsBasic<Mask extends MaskPropsBasic = MaskPropsBasic, Icon extends IconPropsBasic = IconPropsBasic, Field extends FieldPropsBasic = FieldPropsBasic, FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = MaskPropsInclude<Mask> & FieldPropsInclude<Icon, Field, FieldLabel, FieldMessage, FieldCounter, Progress> & FieldInputSocialProps & {
    /** Social network type. @keywords socialType social network */
    socialType?: InputSocialTypeValue;
    /** Custom icon map per social network. @keywords socialIcons custom icons */
    socialIcons?: Partial<Record<InputSocialTypeValue, string>>;
};
export type InputSocialProps = InputSocialPropsBasic & InputSocialPropsToken;
/** Default InputSocial prop values. @keywords InputSocial defaults */
export declare const defaultsInputSocial: {
    type: string;
    autocomplete: string;
    maskVisible: boolean;
};