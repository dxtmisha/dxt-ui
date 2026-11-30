// md5:78e155049156b9d6f2d58233a1c0f5dd true
import type { ConstrBind } from '@dxtmisha/functional';

/** Required components configuration for SnackbarItem inclusion. @keywords snackbar, item, component, include */
export type SnackbarItemComponentInclude = {
    snackbarItem?: object;
};

/** Properties for embedding a SnackbarItem component with bound attributes. @keywords snackbar, item, props, attributes */
export type SnackbarItemPropsInclude<SnackbarItemProps extends SnackbarItemPropsBasic = SnackbarItemPropsBasic> = {
    snackbarItemAttrs?: ConstrBind<SnackbarItemProps>;
};