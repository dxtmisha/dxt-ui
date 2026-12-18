// md5:3a312865bb9d40182ab48c4486c66420 true
/** Manages Open Graph meta tags. @keywords opengraph, og, meta, seo, social */
export declare class MetaOg extends MetaManager<MetaOpenGraphTag[]> {
    /** Initializes a new MetaOg instance. @keywords constructor, init, opengraph */
    constructor();
    /** Gets the Open Graph description. @keywords og:description, description, get */
    getDescription(): string;
    /** Gets the Open Graph image URL. @keywords og:image, image, url, get */
    getImage(): string;
    /** Gets the Open Graph locale. @keywords og:locale, locale, language, get */
    getLocale(): string;
    /** Gets the Open Graph site name. @keywords og:site_name, siteName, get */
    getSiteName(): string;
    /** Gets the Open Graph title. @keywords og:title, title, get */
    getTitle(): string;
    /** Gets the Open Graph type, or empty string if unset. @keywords og:type, type, get */
    getType(): MetaOpenGraphType | '';
    /** Gets the Open Graph URL. @keywords og:url, url, get */
    getUrl(): string;
    /** Sets the Open Graph description and returns this instance. @keywords og:description, description, set */
    setDescription(description: string): this;
    /** Sets the Open Graph image URL and returns this instance. @keywords og:image, image, url, set */
    setImage(url: string): this;
    /** Sets the Open Graph locale (e.g. 'en_US') and returns this instance. @keywords og:locale, locale, set */
    setLocale(locale: string): this;
    /** Sets the Open Graph site name and returns this instance. @keywords og:site_name, siteName, set */
    setSiteName(siteName: string): this;
    /** Sets the Open Graph title and returns this instance. @keywords og:title, title, set */
    setTitle(title: string): this;
    /** Sets the Open Graph type (or empty string to clear) and returns this instance. @keywords og:type, type, clear, set */
    setType(type: MetaOpenGraphType | ''): this;
    /** Sets the Open Graph URL and returns this instance. @keywords og:url, url, set */
    setUrl(url: string): this;
}