// md5:1c2ecacb0543d2c16774257f7cc15a30 true
type FieldLabelPropsToken = {};
/** Props for a field label with counter, progress, skeleton, and base label options. @keywords field label props counter progress skeleton */
export type FieldLabelPropsBasic<FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = LabelProps & FieldCounterPropsInclude<FieldCounter> & ProgressPropsInclude<Progress> & SkeletonPropsInclude & {
    /** Identifier of the input element this label is for. @keywords label for input id */
    for?: string;
    /** Whether the field is required. @keywords required field label */
    required?: boolean;
};
/** Incoming properties for the field label component. @keywords field label props */
export type FieldLabelProps = FieldLabelPropsBasic & FieldLabelPropsToken;
/** Default values for field label properties. @keywords field label defaults */
export declare const defaultsFieldLabel: {};