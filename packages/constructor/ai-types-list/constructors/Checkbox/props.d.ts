// md5:143079c41de0ad249f4d0c66f4d9345d true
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

/** Basic properties for Checkbox component. @keywords checkbox, props */
export type CheckboxPropsBasic<Image extends ImagePropsBasic = ImagePropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = LabelProps & DescriptionProps & FieldMessagePropsInclude<FieldMessage, FieldCounter> & FieldInputCheckProps & ProgressPropsInclude<Progress> & EnabledProps & ModelProps<boolean> & ModelPropsSelected & SkeletonPropsInclude & {
    /** Selected value for variant matching. */
    selected?: string;
    /** Icon for the checked state. */
    iconCheckbox?: string | ConstrBind<Image> | null;
    /** Icon for the indeterminate state. */
    iconIndeterminate?: string | ConstrBind<Image> | null;
};

/** Properties for Checkbox component. @keywords checkbox, props */
export type CheckboxProps = CheckboxPropsBasic & CheckboxPropsToken;

/** Default property values for Checkbox component. @keywords checkbox, defaults */
export declare const defaultsCheckbox: {
    block: boolean;
    itemCenter: boolean;
    modelValue: undefined;
    valueVariant: undefined;
    valueVariantHide: string;
};