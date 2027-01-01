// md5:897f9256786e826c12175874388eb329 true
type WidgetPropsToken = {
    editing?: boolean;
};
/** Basic Widget component props. @keywords widget props basic placement resize adaptive */
export type WidgetPropsBasic = WidgetPlacement & TextWidgetResizePropsInclude & {
    /** Widget identifier. @keywords widget value id */
    value?: string;
    /** Breakpoint-specific placement and size overrides. @keywords widget adaptive breakpoint */
    adaptive?: WidgetAdaptive;
    /** Shows resize handle while editing. @keywords widget resizable resize */
    resizable?: boolean;
    /** Element ID describing resize handle. @keywords widget handle describedby */
    handleDescribedby?: string;
    /** Blocks content like editing: no focus or events. @keywords widget inert content */
    contentInert?: boolean;
    /** Keeps content available while editing. @keywords widget active content */
    contentActive?: boolean;
    /** Root element HTML tag name. @keywords widget tag html */
    tag?: string;
};
/** Incoming Widget properties. @keywords widget props incoming */
export type WidgetProps = WidgetPropsBasic & WidgetPropsToken;
/** Default Widget property values. @keywords widget defaults */
export declare const defaultsWidget: {
    tag: string;
};
export {};