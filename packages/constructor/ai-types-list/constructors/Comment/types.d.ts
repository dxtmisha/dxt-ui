// md5:e5725469fd1cd1021deb6d3052145457 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Describes which components this comment component depends on. @keywords comment components dependencies includes */
export type CommentComponents = AvatarComponentInclude & ButtonComponentInclude & RatingComponentInclude;
/** Available events emitted by the comment component. @keywords comment events emits like reply edit remove */
export type CommentEmits = {
    /** The like button was pressed; 'liked' is the requested new state. @keywords like event */
    like: [
        liked: boolean,
        id?: CommentId
    ];
    /** The reply button was pressed. @keywords reply event */
    reply: [
        id?: CommentId
    ];
    /** The edit button was pressed. @keywords edit event */
    edit: [
        id?: CommentId
    ];
    /** The delete button was pressed. @keywords remove delete event */
    remove: [
        id?: CommentId
    ];
};
export interface CommentExpose extends ConstrExpose<HTMLElement, object> {
}
/** Available slots for the comment component. @keywords comment slots default avatar actions replies */
export interface CommentSlots {
    /** Replaces the comment text. @keywords default slot text */
    default?(props: CommentSlotData): any;
    /** Custom avatar. @keywords avatar slot */
    avatar?(props: CommentSlotData): any;
    /** Extra buttons after the standard ones. @keywords actions slot buttons */
    actions?(props: CommentSlotData): any;
    /** Replies and the reply form. @keywords replies slot form */
    replies?(props: CommentSlotData): any;
}
/** CSS class names for the comment component sub-elements. @keywords comment classes css */
export type CommentClasses = {
    /** Root element classes. @keywords main root */
    main: ConstrClass;
    avatar: string;
    body: string;
    header: string;
    author: string;
    time: string;
    rating: string;
    content: string;
    actions: string;
    action: string;
    replies: string;
};