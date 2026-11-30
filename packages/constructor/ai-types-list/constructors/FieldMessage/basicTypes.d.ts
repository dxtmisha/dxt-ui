// md5:7c5519a6316338b4cac4705f04147e4c true
import type { ConstrBind } from '@dxtmisha/functional';

export type FieldMessageSlot = {
    message?: string;
    helperMessage?: string;
    warningMessage?: string;
    validationMessage?: string;
};

export type FieldMessageComponentInclude = {
    fieldMessage?: object;
};

/** Field message integration properties @keywords field message, props, validation, warning, helper */
export interface FieldMessagePropsInclude<FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic> extends FieldCounterPropsInclude<FieldCounter> {
    forceShowMessage?: boolean;
    hasHtmlCode?: boolean;
    disabled?: boolean;
    warning?: boolean;
    helperMessage?: string;
    warningMessage?: string;
    validationMessage?: string;
    fieldMessageAttrs?: ConstrBind<FieldMessage>;
    helperId?: string;
    warningId?: string;
    validationId?: string;
}