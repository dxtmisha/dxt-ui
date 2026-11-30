// md5:9b61c56161ffdd236d2134b83af18edc true
import type { ConstrBind } from '@dxtmisha/functional';

/** Components required for TextareaAutosize inclusion. @keywords textarea, autosize, component */
export type TextareaAutosizeComponentInclude = {
    /** TextareaAutosize component configuration. */
    textareaAutosize?: object;
};

/** Properties required for TextareaAutosize inclusion. @keywords textarea, autosize, props */
export type TextareaAutosizePropsInclude<TextareaAutosize extends TextareaAutosizePropsBasic = TextareaAutosizePropsBasic> = {
    /** Bound attributes passed directly to the textarea element. */
    textareaAttrs?: ConstrBind<TextareaAutosize>;
    /** Whether the textarea should automatically adjust its height. */
    autosize?: boolean;
};