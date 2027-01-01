// md5:6b753f22c68340c9c24b8525d5da80ee true
/** Kinescope video controller backed by the official Kinescope IFrame Player API. @keywords kinescope video player iframe embed controller */
export declare class VideoKinescope extends VideoAbstract {
    /** Checks whether the source URL belongs to Kinescope. @keywords kinescope url check canHandleUrl supported */
    static canHandleUrl(source: string): boolean;
    /** Parses `kinescope.io/{id}`, `/embed/{id}`, and `/watch/{id}` URLs into video metadata. @keywords kinescope parse url embed watch metadata */
    static parseUrl(source: string): VideoParsedSource | undefined;
    /** Returns Kinescope control capability flags. @keywords capabilities controls kinescope flags */
    getCapabilities(): VideoCapabilities;
    /** Builds the Kinescope embed URL. @keywords embed url build kinescope */
    getEmbedUrl(): string;
    /** Returns canonical provider name `'kinescope'`. @keywords provider name kinescope */
    getProviderName(): VideoProviderName;
    /** Returns regions where Kinescope is popular. @keywords regions popularity kinescope */
    getRegions(): readonly VideoRegion[];
}