// md5:2fc4d78d3162d8a0ef94e688b54c5613 true
import type { ConstrBind } from '@dxtmiha/functional';
export type SelectValueComponentInclude = {
    selectValue?: object;
};
/** Interface for selectValue include props @keywords selectValue include props */
export interface SelectValuePropsInclude<SelectValue extends SelectValuePropsBasic = SelectValueProps> {
    disabled?: boolean;
    /** Additional attributes for the SelectValue component @keywords selectValue attrs attributes */
    selectValueAttrs?: ConstrBind<SelectValue>;
}