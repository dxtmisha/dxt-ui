// md5:716e9eba790e04adeef299332b7ca111 true
import type { ConstrBind } from '@dxtmisha/functional';
type SelectionCardPropsToken = {
    indicatorPosition?: 'start' | 'end';
    horizontal?: boolean;
    compact?: boolean;
    block?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    invalid?: boolean;
};
/** Props for SelectionCard component @keywords SelectionCard props */
export type SelectionCardPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Image extends ImagePropsBasic = ImagePropsBasic, Badge extends BadgePropsBasic = BadgePropsBasic> = AriaLabelPropsInclude & DescriptionProps & EnabledProps & Omit<IconPropsInclude<Icon>, 'selected'> & ImagePropsInclude<Image> & LabelProps & ModelProps<boolean, boolean> & ModelPropsSelected<SelectionCardValue, SelectionCardValue> & SkeletonPropsInclude & {
    /** Standalone checked value @keywords value checked */
    value?: boolean;
    /** Group selected value @keywords selected group */
    selected?: SelectionCardValue;
    /** Option value for radio/checkbox group mode @keywords variant option group */
    valueVariant?: string | number;
    /** Native input name attribute @keywords name input */
    name?: string;
    /** Enables checkbox semantics and array group selection @keywords multiple checkbox group */
    multiple?: boolean;
    /** Short secondary caption below description @keywords caption secondary */
    caption?: string;
    /** Header trailing metadata (e.g., price or ETA) @keywords meta header */
    meta?: string;
    /** Optional badge label or props @keywords badge label */
    badge?: string | number | ConstrBind<Badge>;
    /** Additional attributes for embedded Badge @keywords badge attrs */
    badgeAttrs?: ConstrBind<Badge>;
    /** Hides visual radio/checkbox indicator @keywords indicator hide radio checkbox */
    indicatorHide?: boolean;
};
export type SelectionCardProps = SelectionCardPropsBasic & SelectionCardPropsToken;
/** Default property values for SelectionCard @keywords defaults SelectionCard */
export declare const defaultsSelectionCard: {
    indicatorPosition: string;
    modelValue: undefined;
    value: undefined;
};