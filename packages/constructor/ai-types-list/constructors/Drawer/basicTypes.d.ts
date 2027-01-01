// md5:e410b155e22b89d745b7c9b3d12de531 true
import type { ConstrBind } from '@dxtmiha/functional';
/** Side from which the drawer panel slides in. @keywords drawer position side slide */
export type DrawerPosition = 'right' | 'left' | 'top' | 'bottom';
/** Component map for including the Drawer component. @keywords drawer include component map */
export type DrawerComponentInclude = {
    /** Drawer component configuration. @keywords drawer config */
    drawer?: object;
};
/** Props used to configure an embedded Drawer. @keywords drawer props include bind */
export type DrawerPropsInclude<Drawer extends DrawerPropsBasic = DrawerPropsBasic> = {
    /** Additional attributes passed to the Drawer. @keywords drawer attrs attributes bind */
    drawerAttrs?: ConstrBind<Drawer>;
};