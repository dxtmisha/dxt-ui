// md5:d6ef05bf7ac66c323a8a7d01ddfdd244 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type CommentListComponents = CommentComponentInclude;
export type CommentListEmits = {
    /** Like button pressed; `liked` is the requested state @keywords like favorite vote */
    like: [
        liked: boolean,
        id: CommentId,
        item: CommentListData
    ];
    /** Reply button pressed @keywords reply answer respond */
    reply: [
        id: CommentId,
        item: CommentListData
    ];
    /** Edit button pressed @keywords edit modify update */
    edit: [
        id: CommentId,
        item: CommentListData
    ];
    /** Delete button pressed @keywords remove delete destroy */
    remove: [
        id: CommentId,
        item: CommentListData
    ];
};
export interface CommentListExpose extends ConstrExpose<HTMLDivElement, object> {
}
export interface CommentListSlots {
    /** Content after the list, e.g. a comment form @keywords default slot form */
    default?(): any;
    /** Empty state content @keywords empty placeholder no-data */
    empty?(): any;
    /** Custom comment avatar @keywords avatar image user */
    avatar?(props: CommentListSlotData): any;
    /** Replaces comment text @keywords content text body */
    content?(props: CommentListSlotData): any;
    /** Extra comment buttons @keywords actions buttons toolbar */
    actions?(props: CommentListSlotData): any;
    /** Content under a comment before its replies, e.g. a reply form @keywords reply form nested */
    reply?(props: CommentListSlotData): any;
}
export type CommentListClasses = {
    /** Root element classes @keywords main root */
    main: ConstrClass;
    list: string;
    item: string;
    replies: string;
    empty: string;
};