// md5:cc5cb77e2efdfd66bd54c84310dcc0f1 true
export declare class GoogleMapLoader extends MapLoaderAbstract<GoogleMapsImportLibrary, GoogleMapLoaderOptions> {
    /** Resets cached SDK and configuration so a later `load()` reinitializes. @keywords reset google maps loader cache */
    reset(): this;
    /** Loads a Google Maps library, bootstrapping the SDK when needed. @keywords import library google maps loader */
    importLibrary<Name extends keyof google.maps.ImportLibraryMap>(name: Name): Promise<google.maps.ImportLibraryMap[Name]>;
}