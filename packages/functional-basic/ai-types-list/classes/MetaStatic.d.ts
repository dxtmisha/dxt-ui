// md5:0b1c7c432dd62eabdc98da31b8a6e532 true
/** Static API for managing page meta tags, Open Graph, and Twitter Cards @keywords meta tags seo og twitter */
export declare class MetaStatic {
    /** Gets the author meta tag value @keywords meta author get */
    static getAuthor(): string;
    /** Gets the canonical URL @keywords meta canonical url get */
    static getCanonical(): string;
    /** Gets the description meta tag value @keywords meta description get */
    static getDescription(): string;
    /** Gets the Open Graph image URL @keywords meta og image url get */
    static getImage(): string;
    /** Gets the Meta instance for the current storage context @keywords meta instance context storage */
    static getItem(): Meta;
    /** Gets the keywords meta tag value @keywords meta keywords get */
    static getKeywords(): string;
    /** Gets the Open Graph locale @keywords meta og locale get */
    static getLocale(): string;
    /** Gets the MetaOg instance for Open Graph operations @keywords meta og opengraph instance */
    static getOg(): MetaOg;
    /** Gets the robots meta tag directive @keywords meta robots directive get */
    static getRobots(): MetaRobots;
    /** Gets the Open Graph site name @keywords meta og site name get */
    static getSiteName(): string;
    /** Gets the page title without suffix @keywords meta title get */
    static getTitle(): string;
    /** Gets the MetaTwitter instance for Twitter Card operations @keywords meta twitter card instance */
    static getTwitter(): MetaTwitter;
    /** Sets the author meta tag @keywords meta author set */
    static setAuthor(author: string): typeof MetaStatic;
    /** Sets the canonical URL and updates Open Graph and Twitter Card URLs @keywords meta canonical url og twitter set */
    static setCanonical(canonical: string): typeof MetaStatic;
    /** Sets the description meta tag @keywords meta description set */
    static setDescription(description: string): typeof MetaStatic;
    /** Sets the image URL for Open Graph and Twitter Card @keywords meta image og twitter set */
    static setImage(image: string): typeof MetaStatic;
    /** Sets the keywords meta tag from a string or array @keywords meta keywords set */
    static setKeywords(keywords: string | string[]): typeof MetaStatic;
    /** Sets the Open Graph locale @keywords meta og locale set */
    static setLocale(locale: string): typeof MetaStatic;
    /** Sets the robots meta tag directive @keywords meta robots directive set */
    static setRobots(robots: MetaRobots): typeof MetaStatic;
    /** Sets the site name for Open Graph and Twitter Card @keywords meta site name og twitter set */
    static setSiteName(siteName: string): typeof MetaStatic;
    /** Sets the suffix appended to the page title @keywords meta title suffix set */
    static setSuffix(suffix?: string): typeof MetaStatic;
    /** Sets the page title with suffix and updates Open Graph and Twitter Card titles @keywords meta title og twitter set */
    static setTitle(title: string): typeof MetaStatic;
    /** Generates complete HTML for all meta tags including Open Graph and Twitter Card @keywords meta html render og twitter */
    static html(): string;
    /** Generates the page title as an HTML-safe string @keywords meta title html escape */
    static htmlTitle(): string;
}