// md5:8c6324c953ca0c8e292f516b05d144de true
type MetaList<T extends readonly string[]> = {
    [K in T[number]]?: string;
};
/** Manages HTML meta tags by name or property attribute. @keywords meta tags seo head html manager */
export declare class MetaManager<T extends readonly string[], Key extends keyof MetaList<T> = keyof MetaList<T>> {
    /** Initializes manager with allowed meta tag names and attribute mode ('property' if true, else 'name'). @keywords constructor init meta attribute */
    constructor(listMeta: T, isProperty?: boolean);
    /** Gets meta tag content by name. @keywords get meta content read */
    get(name: Key): string;
    /** Returns object containing all stored meta tags. @keywords getItems all meta dictionary */
    getItems(): MetaList<T>;
    /** Returns list of managed meta tag names. @keywords getListMeta names keys */
    getListMeta(): T;
    /** Sets content of a meta tag; returns instance for chaining. @keywords set meta content update */
    set(name: Key, content: string): this;
    /** Sets multiple meta tags from a dictionary object; returns instance for chaining. @keywords setByList bulk batch update meta */
    setByList(metaList: MetaList<T>): this;
    /** Renders all meta tags as an HTML string. @keywords html render serialize meta tags */
    html(): string;
}