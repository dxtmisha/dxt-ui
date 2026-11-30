// md5:5e87f3cc5e409f952358108409955a2c true
import type { ConstrBind } from '@dxtmisha/functional';

export type ListItemPropsToken = {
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

/** List item base properties configuration. @keywords list, item, props, config */
export type ListItemPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Badge extends BadgePropsBasic = BadgePropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic, Checkbox extends CheckboxPropsBasic = CheckboxPropsBasic, Radio extends RadioPropsBasic = RadioPropsBasic> = LabelHighlightProps & DescriptionProps & PrefixProps & CaptionProps & SuffixProps & IconTrailingPropsInclude<Icon> & BadgePropsInclude<Badge> & ProgressPropsInclude<Progress> & SkeletonPropsInclude & EnabledProps & EventClickProps & AriaRolePropsInclude & ListItemLazyPropsInclude & {
    /** Target URL address for link navigation. */
    href?: string;
    /** Rendered HTML element tag. */
    tag?: 'button' | 'a' | 'span' | 'li' | 'div' | string;
    /** Enables list item filtering mode. */
    filterMode?: boolean;
    /** Displays a divider after the item. */
    divider?: boolean;
    /** Visual selection indicator style. */
    selectionStyle?: 'radio' | 'checkbox' | 'checkmark' | 'none';
    /** Tab index for keyboard focus management. */
    tabindex?: number | string;
    /** Attributes forwarded to the checkbox component. */
    checkboxAttrs?: ConstrBind<Checkbox>;
    /** Attributes forwarded to the radio button component. */
    radioAttrs?: ConstrBind<Radio>;
    /** Custom icon identifier for the checkbox. */
    iconCheckbox?: IconValue<Icon>;
    /** List item variant or categorization type. */
    type?: string;
    /** Identifier of the parent item in hierarchical lists. */
    parent?: string;
    /** Parent list identifier. */
    listId?: number;
};

/** Combined list item properties including base and token definitions. @keywords list, item, props */
export type ListItemProps = ListItemPropsBasic & ListItemPropsToken;

/** Default property values for the list item component. @keywords list, item, defaults */
export declare const defaultsListItem: {
    iconAlign: string;
    controlPosition: string;
    tabindex: string;
    role: string;
    selectionStyle: string;
    lazyCacheHeight: boolean;
};