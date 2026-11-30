// md5:22a7250754aa64d2f7e4ac6ba5ce4fc2 true
import type { ConstrBind } from '@dxtmisha/functional';

/** Component inclusion configuration for FieldCounter. @keywords field counter, component include */
export type FieldCounterComponentInclude = {
    /** FieldCounter component configuration. */
    fieldCounter?: object;
};

/** Field counter inclusion properties. @keywords field counter, counter props, display limit */
export interface FieldCounterPropsInclude<FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic> {
    /** Counter value. */
    counter?: FieldCounterPropsBasic['counter'];
    /** Whether to show the counter. */
    counterShow?: boolean;
    /** Template for the counter display. */
    counterTemplate?: FieldCounterPropsBasic['template'];
    /** Unique ID for the counter. */
    counterId?: string;
    /** Maximum allowed length. */
    maxlength?: FieldCounterPropsBasic['maxlength'];
    /** Additional attributes for the FieldCounter component. */
    fieldCounterAttrs?: ConstrBind<FieldCounter>;
}