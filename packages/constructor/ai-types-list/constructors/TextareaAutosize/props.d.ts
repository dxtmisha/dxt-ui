// md5:ff158bada9e50ca1ba5b9aa9d9609efc true
import type { ConstrBind } from '@dxtmiga/functional';
type TextareaAutosizePropsToken = {
    autosize?: boolean;
};
export type TextareaAutosizePropsBasic = {
    value?: string;
    inputAttrs?: ConstrBind;
};
export type TextareaAutosizeProps = TextareaAutosizePropsBasic & TextareaAutosizePropsToken;
/** Default values for TextareaAutosize properties. @keywords TextareaAutosize defaults autosize */
export declare const defaultsTextareaAutosize: {
    autosize: boolean;
};