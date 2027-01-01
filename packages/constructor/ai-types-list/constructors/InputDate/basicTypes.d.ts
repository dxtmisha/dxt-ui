// md5:cb4fc8023fa45ca9825f18a07cd08c8b true
import type { ConstrBind } from '@dxtmisha/functional';
/** Component map for including InputDate @keywords InputDate component include map */
export type InputDateComponentInclude = {
    inputDate?: object;
};
/** Events forwarded by InputDateInclude @keywords InputDate events confirm cancel */
export type InputDateEmitsInclude = {
    confirm: [value: CalendarValue];
    cancel: [];
};
/** Exposed API returned by InputDateInclude @keywords InputDate expose API */
export interface InputDateExposeInclude extends InputDateExpose {
    /** Returns the underlying InputDate component instance @keywords InputDate instance element */
    getInputDateElement(): ConstrBind<InputDateExpose> | undefined;
}
/** Shared parent properties forwarded to an embedded InputDate component @keywords InputDate props include attrs */
export type InputDatePropsInclude<InputDate extends InputDateProps = InputDateProps> = {
    /** Additional attributes forwarded to InputDate @keywords InputDate attrs */
    inputDateAttrs?: ConstrBind<InputDate>;
};