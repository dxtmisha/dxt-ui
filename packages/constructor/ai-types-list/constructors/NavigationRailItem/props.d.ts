// md5:321bbfb128aa2550ec80e35510ea9b2d true
type NavigationRailItemPropsToken = {
  focus?: boolean;
  open?: boolean;
  selectedChild?: boolean;
  readonly?: boolean;
  disabled?: boolean;
  divider?: boolean;
};
/** Base props for NavigationRailItem, combining label, icon, badge, progress, skeleton, enabled, click, and ARIA role props with navigation options. @keywords navigation rail item props base */
export type NavigationRailItemPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Badge extends BadgePropsBasic = BadgePropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = LabelProps & IconPropsInclude<Icon> & BadgePropsInclude<Badge> & ProgressPropsInclude<Progress> & SkeletonPropsInclude & EnabledProps & EventClickProps & AriaRolePropsInclude & {
  /** Link URL. */
  href?: string;
  /** HTML tag for the item. */
  tag?: 'button' | 'a' | 'span' | 'li' | 'div' | string;
  /** Show divider. */
  divider?: boolean;
  /** Selection style. */
  selectionStyle?: 'radio' | 'checkbox' | 'checkmark' | 'none';
  /** Tab index for keyboard navigation. */
  tabindex?: number | string;
  /** Item type. */
  type?: string;
  /** Parent identifier. */
  parent?: string;
  /** List identifier. */
  listId?: number;
};
/** Incoming navigation rail item props. @keywords navigation rail item props */
export type NavigationRailItemProps = NavigationRailItemPropsBasic & NavigationRailItemPropsToken;
/** Default values for NavigationRailItem props. @keywords navigation rail item defaults */
export declare const defaultsNavigationRailItem: {
  tabindex: string;
  role: string;
};