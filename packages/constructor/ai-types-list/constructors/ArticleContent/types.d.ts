// md5:2ae00423b0b8b76095cc638d7b227110 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type ArticleContentComponents = object;
export type ArticleContentEmits = {};
export interface ArticleContentExpose extends ConstrExpose<HTMLDivElement, object> {}
export interface ArticleContentSlots {
    /** Content shown when html is empty. @keywords article content slot default empty */
    default?(props: Record<string, never>): any;
}
export type ArticleContentClasses = {
    /** Root element classes. @keywords article content root classes */
    main: ConstrClass;
};