// md5:2dd511f7df13071dd3e58e250901f5ee true
export type WidgetBreakpoint = 'sm' | 'md' | 'lg' | 'xl' | '2xl';
export type WidgetLevel = 'base' | WidgetBreakpoint;
/** Describes a widget's placement and size in grid cells. @keywords widget placement grid cells x y width height */
export type WidgetPlacement = {
    x?: number | string;
    y?: number | string;
    width?: number | string;
    height?: number | string;
};
/** Breakpoint-specific placement overrides for a widget. @keywords widget adaptive breakpoint placement overrides */
export type WidgetAdaptive = Partial<Record<WidgetBreakpoint, WidgetPlacement>>;
/** Nested widget component slot. @keywords widget component nested include */
export type WidgetComponentInclude = {
    widget?: object;
};
/** Shared widget props passed to nested widget components. @keywords widget props include attrs nested */
export type WidgetPropsInclude<WidgetProps extends WidgetPropsBasic = WidgetPropsBasic> = {
    widgetAttrs?: ConstrBind<WidgetProps>;
};