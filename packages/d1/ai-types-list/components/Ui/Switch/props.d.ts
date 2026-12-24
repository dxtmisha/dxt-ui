// md5:950120545fd7069d27e5f1cc69163695 true
import { type SwitchPropsBasic } from '@dxtmisha/constructor/Switch';
export declare const propsValues: {
    adaptive: string[];
    container: string[];
    palette: string[];
};
/** Incoming switch properties combining base switch props with token overrides. @keywords switch props properties token */
export type SwitchProps = SwitchPropsBasic<ImageProps, FieldMessageProps, FieldCounterProps, ProgressProps> & PropsToken;
/** Default property values for the switch component. @keywords switch defaults properties */
export declare const defaults: Record<never, never>;