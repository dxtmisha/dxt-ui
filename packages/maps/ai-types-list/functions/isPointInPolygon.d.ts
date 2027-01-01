// md5:1b1f07c1d158646bbf14186ef3b610b8 true
/** Checks whether a point lies inside a polygon via ray-casting; returns false if the polygon has fewer than three vertices. @keywords isPointInPolygon point-in-polygon ray-casting geometry hit-test containment */
export declare function isPointInPolygon(point: MapCoordinates, polygon: readonly MapCoordinates[]): boolean;