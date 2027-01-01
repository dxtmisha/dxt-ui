// md5:a5797e62da02d96e26564ffcf83cfb1b true
/** Default Web Mercator zoom presets mapped by semantic zoom level. @keywords map, zoom, presets, web mercator, scale, defaults */
export declare const DEFAULT_MAP_ZOOM_SCALE: Record<MapZoomLevel, number>;
/**
 * Converts a semantic zoom level or numeric zoom value into a clamped numeric zoom.
 *
 * @remarks Also accepts a provider-specific scale table to map presets to custom values.
 * @keywords resolve, map, zoom, level, clamp, convert, numeric, scale, preset
 */
export declare function resolveMapZoom(zoom: MapZoom, scale?: Record<MapZoomLevel, number>): number;