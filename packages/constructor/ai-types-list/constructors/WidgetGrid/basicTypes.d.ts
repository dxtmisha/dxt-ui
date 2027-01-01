// md5:9803f0adb1ae7b6e5dccfdf1f0c27431 true
/** Widget grid arrangement mode: `auto` flows widgets in list order; `dense` fills earlier gaps; `free` keeps manual positions; `rows` removes fully empty rows; `compact` pulls widgets up into free cells. @keywords widget grid layout mode arrangement auto dense free rows compact */
export type WidgetGridMode = 'auto' | 'dense' | 'free' | 'rows' | 'compact';
/** Behavior when an edited widget overlaps others. @keywords widget grid collision overlap push swap prevent */
export type WidgetGridCollision = 'push' | 'swap' | 'prevent';
/** Kind of a widget change. @keywords widget grid action move resize */
export type WidgetGridAction = 'move' | 'resize';
/** Column or row count, or `auto`. @keywords widget grid size columns rows */
export type WidgetGridSize = number | 'auto';
/** Widget descriptor of the grid with placement, size limits and interaction flags. @keywords widget grid item placement static minWidth maxWidth */
export type WidgetGridItem = WidgetPlacement & {
    /** Unique identifier. */
    value: string;
    /** Accessible name of the widget. */
    label?: string;
    /** Placement and size overrides per breakpoint. */
    adaptive?: WidgetAdaptive;
    /** Minimum width in columns. */
    minWidth?: number;
    /** Maximum width in columns. */
    maxWidth?: number;
    /** Minimum height in rows. */
    minHeight?: number;
    /** Maximum height in rows. */
    maxHeight?: number;
    /** Pinned widget: cannot be changed and is not pushed by others. */
    static?: boolean;
    /** Forbids moving by the user. */
    noMove?: boolean;
    /** Forbids resizing by the user. */
    noResize?: boolean;
    /** Keeps content interactive while editing, e.g. for a nested grid. */
    contentActive?: boolean;
};
/** Grid settings that may differ between breakpoints. @keywords widget grid view columns rows cellHeight */
export type WidgetGridView = {
    /** Number of columns. */
    columns?: WidgetGridSize;
    /** Number of rows. */
    rows?: WidgetGridSize;
    /** Row height: pixels, a CSS length, or `square`. */
    cellHeight?: number | string;
};
/** Grid settings overrides per breakpoint. @keywords widget grid adaptive breakpoint overrides */
export type WidgetGridAdaptive = Partial<Record<WidgetBreakpoint, WidgetGridView>>;
/** Position of a cell in grid coordinates. @keywords widget grid cell x y */
export type WidgetGridCell = {
    x: number;
    y: number;
};
/** Calculated rectangle of a widget in cells. @keywords widget grid box rect width height */
export type WidgetGridBox = WidgetGridCell & {
    /** Identifier of the widget. */
    value: string;
    /** Number of occupied columns. */
    width: number;
    /** Number of occupied rows. */
    height: number;
    /** The widget is pinned. */
    static?: boolean;
};
/** Rules used to arrange boxes in the grid. @keywords widget grid rules mode columns collision */
export type WidgetGridRules = {
    /** Arrangement mode. */
    mode: WidgetGridMode;
    /** Number of columns. */
    columns: number;
    /** Row limit, if set. */
    rows?: number;
    /** Collision behavior. */
    collision?: WidgetGridCollision;
};
/** Widget prepared for rendering. @keywords widget grid render item index placement */
export type WidgetGridRenderItem = {
    /** Widget of the list. */
    item: WidgetGridItem;
    /** Index in the rendering order. */
    index: number;
    /** Base placement. */
    placement: WidgetPlacement;
    /** Placement overrides per breakpoint. */
    adaptive?: WidgetAdaptive;
};
/** Grid cell sizes measured in the DOM. @keywords widget grid metrics columnWidth rowHeight gap DOMRect rtl */
export type WidgetGridMetrics = {
    /** Number of columns. */
    columns: number;
    /** Width of a column in pixels. */
    columnWidth: number;
    /** Height of a row in pixels. */
    rowHeight: number;
    /** Gap between columns in pixels. */
    columnGap: number;
    /** Gap between rows in pixels. */
    rowGap: number;
    /** Position of the grid body in the window. */
    rect: DOMRect;
    /** Right-to-left writing direction. */
    isRtl: boolean;
};
/** Data of an executed widget change. @keywords widget grid change action move resize */
export type WidgetGridChange = {
    /** Kind of the change. */
    type: WidgetGridAction;
    /** Identifier of the widget. */
    value: string;
    /** Widget after the change. */
    item: WidgetGridItem;
};
/** Temporary grid state while a widget is being edited. @keywords widget grid preview editing placements */
export type WidgetGridPreview = {
    /** Identifier of the edited widget. */
    value: string;
    /** Kind of the change. */
    type: WidgetGridAction;
    /** Layout level being edited. */
    level: WidgetLevel;
    /** List in the previewed order. */
    list: WidgetGridItem[];
    /** Previewed placement of each widget by its identifier. */
    placements: Map<string, WidgetPlacement>;
};
/** Pixel position and size of the dragged widget inside the grid body. */
export type WidgetGridDragStyle = {
    left: number;
    top: number;
    width: number;
    height: number;
};
/** Data of the slot rendering a widget's content. @keywords widget grid slot content editable */
export type WidgetGridSlotData = {
    /** Widget of the list. */
    item: WidgetGridItem;
    /** Index in the rendering order. */
    index: number;
    /** The grid is being edited. */
    editable: boolean;
};