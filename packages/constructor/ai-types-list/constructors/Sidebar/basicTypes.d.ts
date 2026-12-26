// md5:2d292c50e0df9cafa051daeec6a45149 true
/** CSS variable used by the theme to keep the panel always visible. @keywords sidebar static css variable theme */
export declare const __SIDEBAR_STATIC_NAME = "--sys-sidebar-static";
/** Props passed to the default sidebar slot: open/static visibility flags plus close and toggle actions. @keywords sidebar slot props open static close toggle */
export type SidebarSlotProps = {
    open: boolean;
    static: boolean;
    close(): void;
    toggle(): void;
};