// md5:9a294e801a5cee30d305f6a6b3a68603 true
type TextareaPropsToken = {};
/** Basic composite properties for the Textarea component. @keywords textarea, props, basic */
export type TextareaPropsBasic<TextareaAutosize extends TextareaAutosizePropsBasic = TextareaAutosizePropsBasic, Icon extends IconPropsBasic = IconPropsBasic, Field extends FieldPropsBasic = FieldPropsBasic, FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = TextareaAutosizePropsInclude<TextareaAutosize> & FieldPropsInclude<Icon, Field, FieldLabel, FieldMessage, FieldCounter, Progress> & FieldTextareaProps<string>;
/** Properties for the Textarea component. @keywords textarea, props */
export type TextareaProps = TextareaPropsBasic & TextareaPropsToken;
/** Default property values for the Textarea component. @keywords textarea, defaults */
export declare const defaultsTextarea: {
    cancel: string;
    autosize: boolean;
};