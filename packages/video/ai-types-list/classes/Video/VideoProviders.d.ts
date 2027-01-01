// md5:adc1a555b53090484f14102f44b90e09 true
/**
 * Static registry of video provider descriptors mirroring `AiProviders`.
 * Supports registering, removing, region filtering, URL-based auto-detection,
 * and instantiating matching `VideoAbstract` controllers.
 * @keywords video providers registry static ai
 */
export declare class VideoProviders {
    /** Checks if a provider is registered under the given name. @keywords has exists registered check */
    static has(name: string): boolean;
    /** Returns a registered provider descriptor by name. @keywords get provider descriptor lookup */
    static get(name: string): VideoProviderRegistration | undefined;
    /** Returns a shallow copy of all registered providers. @keywords getAll providers map snapshot */
    static getAll(): VideoProviderMap;
    /** Returns providers popular in the specified region. @keywords region providers filter */
    static getByRegion(region: VideoRegion): VideoProviderRegistration[];
    /** Returns all registered provider identifiers. @keywords names ids list providers */
    static getNames(): string[];
    /** Registers or replaces a video provider descriptor. @keywords add register provider */
    static add(registration: VideoProviderRegistration): typeof VideoProviders;
    /** Registers multiple video providers from a dictionary. @keywords addList batch register providers */
    static addList(registrations: VideoProviderMap): typeof VideoProviders;
    /** Removes a registered provider by name. @keywords remove delete provider */
    static remove(name: string): typeof VideoProviders;
    /** Clears all registered providers. @keywords reset clear providers */
    static reset(): typeof VideoProviders;
    /**
     * Instantiates the matching `VideoAbstract` controller for a URL using `options.provider`
     * or auto-detection sorted by descending priority.
     * @keywords create controller instantiate video url
     */
    static create(source: string, element?: HTMLElement, options?: VideoOptions, errorCenter?: ErrorCenterInstance): VideoAbstract | undefined;
    /** Detects the highest-priority registered provider capable of handling the source URL. @keywords detect match priority url */
    static detect(source: string): VideoProviderMatch | undefined;
}