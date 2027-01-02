// md5:ccb72bb35634e0d230afb783d3e06b97 true
/** Component dependencies required for article card rendering. @keywords articleCard components dependencies */
export type ArticleCardComponents = ActionsComponentInclude & ArticleMetaComponentInclude & CardMediaComponentInclude;
/** Available article card events. @keywords articleCard events emits */
export type ArticleCardEmits = EventClickEmits & ActionsEmitsInclude & CardMediaEmitsInclude;
/** Exposed article card API with root element ref. @keywords articleCard expose api */
export interface ArticleCardExpose extends ConstrExpose<HTMLDivElement, object> {}
/** Article card slot definitions. @keywords articleCard slots */
export interface ArticleCardSlots {
    /** Replaces the image or carousel. @keywords media carousel image */
    media?(props: CardMediaSlotData): any;
    /** Replaces the badges. @keywords badges */
    badges?(props: CardMediaSlotData): any;
    /** Replaces the buttons over the media. @keywords mediaActions media buttons */
    mediaActions?(props: CardMediaSlotData): any;
    /** Replaces the category. @keywords rubric category */
    rubric?(props: ArticleCardSlotData): any;
    /** Replaces the title text. @keywords title */
    title?(props: ArticleCardSlotData): any;
    /** Additional description content. @keywords description */
    description?: DescriptionSlots['description'];
    /** Replaces the author, date and counters. @keywords meta author date counters */
    meta?(props: ArticleCardSlotData): any;
    /** Replaces the footer buttons. @keywords actions buttons */
    actions?(props: ArticleCardSlotData): any;
    /** Content after the buttons. @keywords footer */
    footer?(props: ArticleCardSlotData): any;
    /** Additional content of the body. @keywords default body content */
    default?(props: ArticleCardSlotData): any;
}
/** Article card CSS class names. @keywords articleCard classes */
export type ArticleCardClasses = {
    main: ConstrClass;
    media: string;
    body: string;
    rubric: string;
    title: string;
    link: string;
    description: string;
    articleMeta: string;
    actions: string;
    footer: string;
};