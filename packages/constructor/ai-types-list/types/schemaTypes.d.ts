// md5:f2df94efaf9445e7f329993b97fe2de7 true
/** Schema.org entity names used in microdata markup. @keywords schema.org microdata type entity */
export type SchemaType = 'AggregateRating' | 'Answer' | 'Article' | 'Brand' | 'BreadcrumbList' | 'FAQPage' | 'ListItem' | 'Offer' | 'Person' | 'Product' | 'PropertyValue' | 'Question' | 'Rating';
/** Schema.org microdata attributes applied to an element. @keywords schema.org microdata attributes itemscope itemtype itemprop */
export type SchemaList = {
    itemscope?: '';
    itemtype?: string;
    itemprop?: string;
    content?: string;
    href?: string;
};
/** Option to enable schema.org microdata markup. @keywords schema.org microdata include option */
export type SchemaPropsInclude = {
    schema?: boolean;
};