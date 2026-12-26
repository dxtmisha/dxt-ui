// md5:6a734fe2743f3dc001ef8cecd2add08c true
/** CSS variable set by styles on compact-view screens @keywords navigation panel compact css variable */
export declare const __NAVIGATION_PANEL_COMPACT_NAME = "--sys-navigation-panel-compact";
/** Menu item shared by both panel views, with an optional short label for the compact view @keywords navigation panel item menu compact */
export type NavigationPanelItem<Item extends NavigationItemPropsBasic = NavigationItemPropsBasic> = Item & {
    /** Short label for the compact view */
    labelShort?: string;
};
/** Menu list of the panel @keywords navigation panel list menu record */
export type NavigationPanelListRecord<Item extends NavigationItemPropsBasic = NavigationItemPropsBasic> = ListRecord<NavigationPanelItem<Item>>;
/** Slot properties of the panel @keywords navigation panel slots compact menu */
export type NavigationPanelSlotProps = {
    /** Whether the compact view is active */
    compact: boolean;
    /** Name of the open additional menu */
    menu?: string;
    /** Opens the additional menu */
    openMenu: (menu: string) => void;
    /** Closes the additional menu */
    closeMenu: () => void;
    /** Switches between full and compact views */
    toggle: () => void;
    /** Sets compact or full view */
    setCompact: (compact: boolean) => void;
};