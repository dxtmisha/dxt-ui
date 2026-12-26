// md5:a3a36a25203452b115bf8d9d5267f36d true
type SidebarPropsToken = {
    side?: 'left' | 'right';
    adaptive?: 'staticAlways';
    container?: boolean;
};
/** Basic props of the Sidebar component. @keywords sidebar props basic */
export type SidebarPropsBasic = AriaLabelPropsInclude & TextNavigationPropsInclude & {
    /** Whether the panel is open. @keywords open panel */
    open?: boolean;
    /** Model of the open property. @keywords modelOpen */
    modelOpen?: boolean;
    /** HTML tag of the panel. @keywords tag */
    tag?: string;
};
/** Incoming props for the Sidebar component. @keywords sidebar props */
export type SidebarProps = SidebarPropsBasic & SidebarPropsToken;
/** Default values for Sidebar props. @keywords sidebar defaults */
export declare const defaultsSidebar: {
    side: string;
};