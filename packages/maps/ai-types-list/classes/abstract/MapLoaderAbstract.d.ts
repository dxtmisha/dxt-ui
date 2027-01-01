// md5:b7a152215944234d796e51c1b9e56293 true
import { type ErrorCenterInstance } from '@dxtmisha/functional-basic';
/** Loads a map SDK on first use and shares one instance between all consumers; browser-only, loading is rejected on the server. @keywords map sdk loader abstract singleton browser share instance */
export declare abstract class MapLoaderAbstract<Sdk, Options extends MapLoaderOptions = MapLoaderOptions> {
    /** Creates a map SDK loader with connection options and an optional error-reporting center. @keywords constructor options errorCenter init */
    constructor(options: Options, errorCenter?: ErrorCenterInstance);
    /** Checks whether the SDK has finished loading. @keywords isLoaded loaded state check ready */
    isLoaded(): boolean;
    /** Returns the configured language of SDK responses. @keywords language locale getLanguage */
    getLanguage(): string;
    /** Returns the raw loader options. @keywords options config getOptions */
    getOptions(): Options;
    /** Returns the map provider identifier. @keywords provider name getProvider */
    getProvider(): MapProviderName;
    /** Returns the country used as region bias. @keywords region country bias getRegion */
    getRegion(): string;
    /** Clears the cached SDK reference so a subsequent `load()` initializes it again. @keywords reset clear cache reinit */
    reset(): this;
    /** Loads the SDK; parallel calls share one request and a failed load can be repeated. @throws {ErrorCenterError} outside a browser or when a required API key is missing. @keywords load init sdk promise fetch */
    load(): Promise<Sdk>;
}