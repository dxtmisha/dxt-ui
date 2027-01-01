// md5:3ca0aeb6836035b95c0c05c06912c5fa true
import { type SelectPropsBasic } from '@dxtmisha/constructor/Select';
/** Enumerated values of available Select properties. @keywords select props values constants */
export declare const propsValues: {};
/** Token-based property modifiers applied to Select props. @keywords select props tokens modifiers */
type PropsToken = {};
/** Incoming properties of the Select component, merging base select props with token modifiers. @keywords select props properties icon field label message counter progress menu value */
export type SelectProps = SelectPropsBasic<IconProps, FieldProps, FieldLabelProps, FieldMessageProps, FieldCounterProps, ProgressProps, MenuProps, SelectValueProps> & PropsToken;
/** Default values for Select properties. @keywords select defaults values constants */
export declare const defaults: Record<never, never>;