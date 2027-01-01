// md5:1329ab6d4ecebe3594548ffaffd96086 true
/** Type guard verifying a value holds finite latitude (-90..90) and longitude (-180..180) numbers. @keywords coordinates latitude longitude validation type-guard geolocation */
export declare function isValidCoordinates(value: unknown): value is MapCoordinates;