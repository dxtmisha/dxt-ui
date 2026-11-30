// md5:18e9d0248a98e7f2108ab3ef021567ae true
import type { ConstrBind, NumberOrString } from '@dxtmisha/functional';
/** Components for nested bullet items. @keywords bullet, item, component */
export type BulletItemComponentInclude = {
  bulletItem?: object;
};
/** Properties for nested bullet items. @keywords bullet, item, props */
export type BulletItemPropsInclude<BulletItemProps extends BulletItemPropsBasic = BulletItemPropsBasic> = {
  list?: readonly NumberOrString[];
  itemAttrs?: ConstrBind<BulletItemProps>;
};