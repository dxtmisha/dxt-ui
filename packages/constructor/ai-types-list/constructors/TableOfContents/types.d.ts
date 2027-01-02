// md5:25abedd594bd16703b9ac6e51848202f true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type TableOfContentsComponents = object;
/** Events emitted by the table of contents. @keywords table-of-contents events emits */
export type TableOfContentsEmits = {
    /** Current heading changed. @keywords update selected heading */
    'update:selected': [id: string];
    /** A list item was clicked. @keywords click item */
    click: [event: MouseEvent, item: TableOfContentsItem];
};
export interface TableOfContentsExpose extends ConstrExpose<HTMLDivElement, object> {}
/** Slots available for the table of contents. @keywords table-of-contents slots */
export interface TableOfContentsSlots {
    /** Replaces the title. */
    label?(props: Record<string, never>): any;
    /** Replaces the text of a list item. */
    item?(props: TableOfContentsItem): any;
}
/** Subclass class names of the table of contents. @keywords table-of-contents classes */
export type TableOfContentsClasses = {
    /** Root element classes. */
    main: ConstrClass;
    /** Title element classes. */
    title: string;
    /** List element classes. */
    list: string;
    /** Item element classes. */
    item: string;
    /** Link element classes. */
    link: string;
};