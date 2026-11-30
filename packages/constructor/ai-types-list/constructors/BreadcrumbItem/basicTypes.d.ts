// md5:f689ac774aa65b1d721c26d6251eb8cf true
import type { ConstrBind } from '@dxtmisha/functional';

/** Components required by BreadcrumbItemInclude. @keywords breadcrumb, item, component */
export type BreadcrumbItemComponentInclude = {
    /** BreadcrumbItem component. */
    breadcrumbItem?: object;
};
/** Emits forwarded by BreadcrumbItemInclude. @keywords breadcrumb, item, emits */
export type BreadcrumbItemEmitsInclude = EventClickEmits;
/** Properties for including a list of BreadcrumbItem components. @keywords breadcrumb, item, props */
export type BreadcrumbItemPropsInclude<BreadcrumbItem extends BreadcrumbItemProps = BreadcrumbItemProps> = {
    /** List of breadcrumb items. */
    list?: readonly ConstrBind<BreadcrumbItem>[];
    /** Shared attributes applied to every breadcrumb item. */
    itemAttrs?: ConstrBind<BreadcrumbItem>;
};