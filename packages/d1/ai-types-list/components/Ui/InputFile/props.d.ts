// md5:e1baa8ba7dd9d1b3f106496295dc89ba true
import { type InputFilePropsBasic } from '@dxtmisha/constructor/InputFile';
export declare const propsValues: { appearance: string[]; };
type PropsToken = {
    disabled?: boolean;
    readonly?: boolean;
    appearance?: 'list' | 'compact' | 'tile';
};
/** Incoming properties and token overrides for the input file component. @keywords input file props properties */
export type InputFileProps = InputFilePropsBasic<DropzoneProps, FieldCounterProps, FieldLabelProps, FieldMessageProps, IconProps, InputFileDropzoneProps, InputFileItemProps> & PropsToken;
/** Default property values for the input file component. @keywords input file defaults */
export declare const defaults: Record<never, never>;