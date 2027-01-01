// md5:ed0a4f8ea2dab849a17585959a6ff047 true
export type SchemaType = 'AggregateRating' | 'Answer' | 'Brand' | 'BreadcrumbList' | 'FAQPage' | 'ListItem' | 'Offer' | 'Product' | 'PropertyValue' | 'Question' | 'Rating';
/** Schema.org microdata attributes for structured markup @keywords schema.org microdata itemscope itemtype itemprop */
export type SchemaList = {
    /** Starts a new item scope */
    itemscope?: '';
    /** Address of the item type */
    itemtype?: string;
    /** Name of the property */
    itemprop?: string;
    /** Machine-readable value of a meta tag */
    content?: string;
    /** Value of a link tag */
    href?: string;
};
/** Interface for including schema.org microdata @keywords schema.org microdata structured data */
export type SchemaPropsInclude = {
    /** Adds schema.org microdata */
    schema?: boolean;
};