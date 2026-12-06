// md5:ff3fc3855793596521c68042722a8fb1 true
import type { ConstrBind } from '@dxtmisha/functional';

type CheckboxPropsToken = {
    block?: boolean;
    adaptive?: 'rightAlways';
    container?: boolean;
    required?: boolean;
    itemCenter?: boolean;
    focus?: boolean;
    disabled?: boolean;
};
/** Base properties for the Checkbox component. @keywords checkbox, props */
export type CheckboxPropsBasic<Image extends ImagePropsBasic = ImagePropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = LabelProps & DescriptionProps & FieldMessagePropsInclude<FieldMessage, FieldCounter> & FieldInputCheckProps & ProgressPropsInclude<Progress> & EnabledProps & ModelProps<boolean> & ModelPropsSelected & SkeletonPropsInclude & {
    /** Selected value for variant matching. */
    selected?: string;
    /** Icon for the checked state. */
    iconCheckbox?: string | ConstrBind<Image> | null;
    /** Icon for the indeterminate state. */
    iconIndeterminate?: string | ConstrBind<Image> | null;
};
export type CheckboxProps = CheckboxPropsBasic & CheckboxPropsToken;
/** Default properties for Checkbox. @keywords checkbox, defaults */
export declare const defaultsCheckbox: {
    block: boolean;
    itemCenter: boolean;
    modelValue: undefined;
    value: undefined;
    valueVariant: undefined;
    valueVariantHide: string;
};