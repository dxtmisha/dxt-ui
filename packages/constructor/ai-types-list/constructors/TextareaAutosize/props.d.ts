// md5:6de4879ff5c1b4f4c3047ee54f2ccfd1 true
import type { ConstrBind } from '@dxtmisha/functional';
export type TextareaAutosizePropsToken = {
    autosize?: boolean;
};
export type TextareaAutosizePropsBasic = {
    /** Current text value. */
    value?: string;
    /** Additional attributes for the textarea element. */
    inputAttrs?: ConstrBind;
};
export type TextareaAutosizeProps = TextareaAutosizePropsBasic & TextareaAutosizePropsToken;
/** Default property values for TextareaAutosize. @keywords defaults, textarea, autosize */
export declare const defaultsTextareaAutosize: {
    autosize: boolean;
};