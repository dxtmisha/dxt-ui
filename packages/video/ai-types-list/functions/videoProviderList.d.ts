// md5:0296d44d8a3612174cbf57a4d3b53ebc true
/** Returns a map of all 21 built-in video provider descriptors. @keywords video providers list registry descriptors built-in */
export declare function getVideoProviderList(): VideoProviderMap;
/** Registers all built-in video providers into the `VideoProviders` registry. @keywords register video providers registry setup built-in @remarks Populates `VideoProviders` with all 21 built-in providers. */
export declare function registerVideoProviders(): typeof VideoProviders;