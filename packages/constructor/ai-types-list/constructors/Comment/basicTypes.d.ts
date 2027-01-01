// md5:28090136c4d20a2df36052f0b7f693f5 true
import type { ConstrBind } from '@dxtmisha/functional';
export type CommentId = string | number;
/** Slot payload passed to Comment slots. @keywords comment slot data author content likes liked */
export type CommentSlotData = {
    id?: CommentId;
    authorName?: string;
    content?: string;
    likes: number;
    liked: boolean;
};
export type CommentComponentInclude = {
    comment?: object;
};
/** Props for embedding comment rows. @keywords comment props include itemAttrs shared attributes */
export type CommentPropsInclude<Comment extends CommentPropsBasic = CommentPropsBasic> = {
    itemAttrs?: ConstrBind<Comment>;
};