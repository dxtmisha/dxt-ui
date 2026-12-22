// md5:a8142216a43f29d07ab652522d5c10c3 true
import type { ConstrBind } from '@dxtmisha/functional';
type ListItemPropsToken = {
    focus?: boolean;
    open?: boolean;
    selectedChild?: boolean;
    readonly?: boolean;
    disabled?: boolean;
    iconTop?: boolean;
    iconAlign?: 'center' | 'edge';
    controlPosition?: 'start' | 'end';
    fill?: string | 'custom';
    divider?: boolean;
};
/** Base properties for list item component. @keywords list item base props */
export type ListItemPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Badge extends BadgePropsBasic = BadgePropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic, Checkbox extends CheckboxPropsBasic = CheckboxPropsBasic, Radio extends RadioPropsBasic = RadioPropsBasic> = LabelHighlightProps & DescriptionProps & PrefixProps & CaptionProps & SuffixProps & IconTrailingPropsInclude<Icon> & BadgePropsInclude<Badge> & ProgressPropsInclude<Progress> & SkeletonPropsInclude & EnabledProps & EventClickProps & AriaRolePropsInclude & ListItemLazyPropsInclude & {
    href?: string;
    tag?: 'button' | 'a' | 'span' | 'li' | 'div' | string;
    filterMode?: boolean;
    divider?: boolean;
    selectionStyle?: 'radio' | 'checkbox' | 'checkmark' | 'none';
    tabindex?: number | string;
    checkboxAttrs?: ConstrBind<Checkbox>;
    radioAttrs?: ConstrBind<Radio>;
    iconCheckbox?: IconValue<Icon>;
    type?: string;
    parent?: string;
    listId?: number;
};
/** Incoming properties for list item. @keywords list item props */
export type ListItemProps = ListItemPropsBasic & ListItemPropsToken;
/** Default values for list item properties. @keywords list item defaults */
export declare const defaultsListItem: {
    iconAlign: string;
    controlPosition: string;
    tabindex: string;
    role: string;
    selectionStyle: string;
    lazyCacheHeight: boolean;
};