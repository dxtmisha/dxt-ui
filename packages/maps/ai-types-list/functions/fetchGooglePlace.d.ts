// md5:1649f13fa5362d734c5e8853ecb38c16 true
/** Fields requested for every place; affects billing cost per request. @keywords google places fields billing request cost */
export declare const GOOGLE_PLACE_FIELDS: readonly [
    "id",
    "displayName",
    "formattedAddress",
    "addressComponents",
    "location",
    "viewport",
    "types"
];
/** Loads the package-relevant Google place data for the given place. @keywords google place fetch load details maps api */
export declare function fetchGooglePlace(place: google.maps.places.Place): Promise<google.maps.places.Place>;