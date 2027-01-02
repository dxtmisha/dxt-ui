// md5:226381a9f3cdbc4d2f05c9443f2d21f8 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';

export type ArticleMetaComponents = FormattedDateComponentInclude & ImageComponentInclude;

export type ArticleMetaEmits = {};

export interface ArticleMetaExpose extends ConstrExpose<HTMLDivElement, object> {}

/** Slot properties for the article meta component. @keywords article meta slots */
export interface ArticleMetaSlots {
    /** Replaces the author content. @keywords author slot */
    author?(props: ArticleMetaSlotData): any;
    /** Additional content at the end. @keywords default slot */
    default?(props: ArticleMetaSlotData): any;
}

/** Class name map for the article meta component. @keywords article meta classes */
export type ArticleMetaClasses = {
    main: ConstrClass;
    image: string;
    author: string;
    date: string;
    readingTime: string;
    views: string;
};