// md5:792d61f5055b17f1672061a64be8d61d true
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
/** Props for integrating FieldMessage and FieldCounter components @keywords field-message, validation, helper, warning, props */
export interface FieldMessagePropsInclude<FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic> extends FieldCounterPropsInclude<FieldCounter> {
    /** Forces the message to display regardless of state */
    forceShowMessage?: boolean;
    /** Renders trusted message strings as HTML */
    hasHtmlCode?: boolean;
    disabled?: boolean;
    warning?: boolean;
    helperMessage?: string;
    warningMessage?: string;
    validationMessage?: string;
    /** Additional bindings and attributes for the FieldMessage component */
    fieldMessageAttrs?: ConstrBind<FieldMessage>;
    helperId?: string;
    warningId?: string;
    validationId?: string;
}