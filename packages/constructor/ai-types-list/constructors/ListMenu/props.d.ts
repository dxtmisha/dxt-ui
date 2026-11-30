// md5:7e75089fe4d7ec23093957c2906321b1 true
export type ListMenuPropsToken = {
    open?: boolean;
    axis?: 'x' | 'y';
    divider?: boolean;
};
export type ListMenuPropsBasic<Window extends WindowPropsBasic = WindowPropsBasic> = WindowPropsInclude<Window>;
export type ListMenuProps = ListMenuPropsBasic & ListMenuPropsToken;
/** Default property values for ListMenu. @keywords list-menu, defaults */
export declare const defaultsListMenu: {
    autoClose: boolean;
};