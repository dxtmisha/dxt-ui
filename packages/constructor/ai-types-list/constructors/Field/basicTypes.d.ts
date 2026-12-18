// md5:a27bd9e3783257151d4832876b57acfc true
import type { ConstrBind } from '@dxtmisha/functional';
/** Control data passed to slots and subcomponents @keywords field, control, binds, slots */
export type FieldControl = {
    /** Unique element ID binding label and input */
    id: string;
    /** CSS classes for the visible input area */
    className: string;
    /** CSS classes for the hidden native input element */
    classHidden: string;
    /** CSS classes applied when focused */
    classForFocus: string;
    /** Native input attribute bindings including ARIA validation and description @keywords aria, input, binds */
    binds: Pick<AriaList, 'aria-invalid' | 'aria-describedby'> & {
        'id': string;
        'class': string;
        'disabled'?: boolean;
        'readonly'?: boolean;
        /** Input identification attribute */
        'data-input': string;
    };
};
export type FieldComponentInclude = {
    field?: object;
};
export interface FieldSlotsInclude extends Omit<FieldSlots, 'default'> {}
/** Props passed to FieldInclude components @keywords field, props, include, attrs */
export type FieldPropsInclude<Icon extends IconPropsBasic = IconPropsBasic, Field extends FieldPropsBasic = FieldPropsBasic, FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = Omit<FieldPropsBasic<Icon, FieldLabel, FieldMessage, FieldCounter, Progress>, 'disabledPrevious' | 'disabledNext' | 'to' | 'value' | 'maxlength' | 'cancelShow' | 'counter' | 'counterTemplate' | 'counterTop' | 'iconArrowLeft' | 'iconArrowRight' | 'iconPlus' | 'iconMinus' | 'iconClose'> & {
    focus?: boolean;
    selected?: boolean;
    readonly?: boolean;
    disabled?: boolean;
    /** Content alignment within the field */
    align?: 'center' | 'right' | 'left';
    /** Cancellation behavior */
    cancel?: 'auto' | 'always' | 'none';
    /** Additional attributes for the Field component */
    fieldAttrs?: ConstrBind<Field>;
};