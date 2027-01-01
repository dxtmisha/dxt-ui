// md5:dd507d9475d32222681cd1594ba6fb73 true
import type { ConstrBind } from '@dxtmisha/functional';
/** Component inclusion contract for InputLanguage. @keywords inputLanguage component include */
export type InputLanguageComponentInclude = {
    /** InputLanguage config object. @keywords inputLanguage config */
    inputLanguage?: object;
};
/** Exposed API returned by InputLanguageInclude. @keywords inputLanguage expose */
export interface InputLanguageExposeInclude extends InputLanguageExpose {
    /** Returns underlying InputLanguage component instance. @keywords get element instance */
    getInputLanguageElement(): ConstrBind<InputLanguageExpose> | undefined;
}
/** Shared parent props forwarded to embedded InputLanguage. @keywords inputLanguage props attrs */
export type InputLanguagePropsInclude<InputLanguage extends InputLanguagePropsBasic = InputLanguagePropsBasic> = {
    /** Additional attrs forwarded to InputLanguage. @keywords inputLanguage attrs */
    inputLanguageAttrs?: ConstrBind<InputLanguage>;
};