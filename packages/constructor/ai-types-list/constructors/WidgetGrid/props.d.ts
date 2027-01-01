// md5:6247bee3e2662ca96d25ce5c47a1fe89 true
/** WidgetGrid design token properties. @keywords WidgetGrid design tokens */
type WidgetGridPropsToken = {
    editable?: boolean;
    mode?: 'auto' | 'dense' | 'free' | 'rows' | 'compact';
};
/** Base WidgetGrid props for widget layout, sizing, collision, and drag behavior. @keywords WidgetGrid props layout grid */
export type WidgetGridPropsBasic<WidgetProps extends WidgetPropsBasic = WidgetPropsBasic> = TextWidgetHintPropsInclude & TextWidgetPositionPropsInclude & TextWidgetResizePropsInclude & TextWidgetResizeHintPropsInclude & WidgetPropsInclude<WidgetProps> & {
    /** Grid widgets; supports v-model:list. @keywords WidgetGrid widgets list v-model */
    list?: WidgetGridItem[];
    /** Column count; `auto` fills width with `cellWidth` columns. @keywords WidgetGrid columns layout */
    columns?: WidgetGridSize;
    /** Row count; manual modes constrain widgets to it. @keywords WidgetGrid rows layout */
    rows?: WidgetGridSize;
    /** Minimum automatic column width in pixels. @keywords WidgetGrid column width cellWidth */
    cellWidth?: number | string;
    /** Row height in pixels, CSS length, or `square`. @keywords WidgetGrid row height cellHeight */
    cellHeight?: number | string;
    /** Gap between cells in pixels or CSS length. @keywords WidgetGrid gap spacing */
    gap?: number | string;
    /** Breakpoint-specific columns, rows, and row height. @keywords WidgetGrid adaptive responsive breakpoints */
    adaptive?: WidgetGridAdaptive;
    /** Overlap behavior for edited widgets in manual modes. @keywords WidgetGrid collision overlap */
    collision?: WidgetGridCollision;
    /** CSS selector for the widget's drag-start element. @keywords WidgetGrid drag handle selector */
    dragHandle?: string;
};
/** Incoming WidgetGrid properties. @keywords WidgetGrid props */
export type WidgetGridProps = WidgetGridPropsBasic & WidgetGridPropsToken;
/** Default WidgetGrid property values. @keywords WidgetGrid defaults */
export declare const defaultsWidgetGrid: {
    mode: string;
};