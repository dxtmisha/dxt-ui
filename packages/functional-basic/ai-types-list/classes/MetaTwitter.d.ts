// md5:70884adcf1b2824daa16ce13c741e1f1 true
/** Manages Twitter Card meta tags. @keywords twitter card, meta tags, seo, social */
export declare class MetaTwitter extends MetaManager<MetaTwitterTag[]> {
    /** Creates a MetaTwitter instance. @keywords constructor, twitter meta */
    constructor();
    /** Gets the Twitter Card type or empty string if unset. @keywords twitter card, getCard */
    getCard(): MetaTwitterCard | '';
    /** Gets the content creator @username. @keywords twitter creator, username, getCreator */
    getCreator(): string;
    /** Gets the card description. @keywords twitter description, getDescription */
    getDescription(): string;
    /** Gets the card image URL. @keywords twitter image, getImage */
    getImage(): string;
    /** Gets the website or brand @username. @keywords twitter site, username, getSite */
    getSite(): string;
    /** Gets the card title. @keywords twitter title, getTitle */
    getTitle(): string;
    /** Gets the page URL. @keywords twitter url, getUrl */
    getUrl(): string;
    /** Sets the Twitter Card type or empty string to clear, returning this instance. @keywords twitter card, setCard */
    setCard(card: MetaTwitterCard | ''): this;
    /** Sets the content creator @username, returning this instance. @keywords twitter creator, username, setCreator */
    setCreator(creator: string): this;
    /** Sets the card description, returning this instance. @keywords twitter description, setDescription */
    setDescription(description: string): this;
    /** Sets the card image URL, returning this instance. @keywords twitter image, setImage */
    setImage(image: string): this;
    /** Sets the website or brand @username, returning this instance. @keywords twitter site, username, setSite */
    setSite(site: string): this;
    /** Sets the card title, returning this instance. @keywords twitter title, setTitle */
    setTitle(title: string): this;
    /** Sets the page URL, returning this instance. @keywords twitter url, setUrl */
    setUrl(url: string): this;
}