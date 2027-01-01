// md5:19e7ff889b58afd1d5cd14ecfe22058f true
/** Cloudflare Stream video controller backed by `sdk.latest.js` (`window.Stream(iframe)`). @keywords cloudflare stream video controller iframe embed */
export declare class VideoCloudflareStream extends VideoAbstract {
    /** Checks whether a URL belongs to Cloudflare Stream. @keywords canHandleUrl supdomains videodelivery watch.cloudflarestream url match */
    static canHandleUrl(source: string): boolean;
    /** Parses Cloudflare Stream customer subdomain, `videodelivery.net`, and `watch.cloudflarestream.com` URLs. @keywords parseUrl extract id metadata url */
    static parseUrl(source: string): VideoParsedSource | undefined;
    /** Returns Cloudflare Stream control capabilities. @keywords capabilities controls flags features */
    getCapabilities(): VideoCapabilities;
    /** Builds the Cloudflare Stream iframe embed URL. @keywords embed iframe url src */
    getEmbedUrl(): string;
    /** Returns configured poster or Cloudflare Stream's thumbnail URL. @keywords poster thumbnail cover image url */
    getPosterUrl(): string | undefined;
    /** Returns canonical provider name `'cloudflare-stream'`. @keywords provider name identifier cloudflare-stream */
    getProviderName(): VideoProviderName;
    /** Returns regions where Cloudflare Stream is popular. @keywords regions location availability popularity */
    getRegions(): readonly VideoRegion[];
}