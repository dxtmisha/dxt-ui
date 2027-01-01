// md5:93b6751bc0c7a22f452cc31b1fb390c8 true
/** Basic properties of the Drawer component, including window, bars, actions, and open state. @keywords drawer props basic window bars actions open */
export type DrawerPropsBasic<Window extends WindowPropsBasic = WindowPropsBasic, Bars extends BarsPropsBasic = BarsPropsBasic, Actions extends ActionsPropsBasic = ActionsPropsBasic> = WindowPropsInclude<Window> & BarsPropsInclude<Bars> & ActionsPropsInclude<Actions> & ModelPropsOpen & {
    /** Whether the drawer is open. @keywords open drawer visibility toggle */
    open?: boolean;
};
/** Incoming properties of the Drawer component. @keywords drawer props */
export type DrawerProps = DrawerPropsBasic & DrawerPropsToken;
/** Default values for Drawer properties. @keywords drawer defaults initial */
export declare const defaultsDrawer: {
    position: string;
    divider: boolean;
    barsBackHide: boolean;
};