// md5:460d8f5de62b66b6e2dbbdd7b5922057 true
/**
 * Converts WGS-84 coordinates to GCJ-02 (used by AMap / Gaode in China); coordinates outside mainland China are returned unchanged. @keywords wgs84 gcj02 coordinate conversion china amap gaode
 */
export declare function convertWgs84ToGcj02(coordinates: MapCoordinates): MapCoordinates;
/**
 * Converts GCJ-02 coordinates back to WGS-84 using iterative fixed-point refinement (sub-millimeter precision); coordinates outside mainland China are returned unchanged. @keywords gcj02 wgs84 coordinate conversion iterative refinement china amap gaode
 */
export declare function convertGcj02ToWgs84(coordinates: MapCoordinates): MapCoordinates;
/**
 * Converts GCJ-02 coordinates to BD-09 (used by Baidu Maps). @keywords gcj02 bd09 coordinate conversion baidu maps
 */
export declare function convertGcj02ToBd09(coordinates: MapCoordinates): MapCoordinates;
/**
 * Converts BD-09 coordinates back to GCJ-02. @keywords bd09 gcj02 coordinate conversion baidu maps
 */
export declare function convertBd09ToGcj02(coordinates: MapCoordinates): MapCoordinates;
/**
 * Converts WGS-84 coordinates to BD-09. @keywords wgs84 bd09 coordinate conversion baidu maps
 */
export declare function convertWgs84ToBd09(coordinates: MapCoordinates): MapCoordinates;
/**
 * Converts BD-09 coordinates to WGS-84. @keywords bd09 wgs84 coordinate conversion baidu maps
 */
export declare function convertBd09ToWgs84(coordinates: MapCoordinates): MapCoordinates;
/**
 * Converts coordinates between any supported coordinate reference systems. @keywords coordinate conversion coordinate systems map wgs84 gcj02 bd09
 */
export declare function convertCoordinates(coordinates: MapCoordinates, from: MapCoordinateSystem, to: MapCoordinateSystem): MapCoordinates;