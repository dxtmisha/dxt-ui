// md5:13b6a9da4feb6d0ab1c15793296a9e06 true
/** Validates a URL for safe use in marker icons or external map resources, allowing http(s) URLs, root-relative paths, and raster base64 image data URLs @keywords url validation safe map icon marker resource data image */
export declare function isSafeMapUrl(url: string, allowDataImage?: boolean): boolean;