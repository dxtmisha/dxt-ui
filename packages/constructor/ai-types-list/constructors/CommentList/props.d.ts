// md5:3e797b0aa3234bb73c9e091140e31629 true
type CommentListPropsToken = {};
/** Basic properties of the CommentList component, including optional replies list and nesting depth. @keywords comment list props replies nesting maxDepth */
export type CommentListPropsBasic<Comment extends CommentPropsBasic = CommentPropsBasic> = AriaLabelPropsInclude & CommentPropsInclude<Comment> & TextCommentEmptyPropsInclude & {
    /** Comments to render; items may contain nested replies. @keywords comment list data replies */
    list?: readonly CommentListData[];
    /** Maximum nesting depth; deeper replies are displayed at this level. @keywords nesting maxDepth depth */
    maxDepth?: number;
};
/** Incoming properties of the CommentList component. @keywords comment list props incoming */
export type CommentListProps = CommentListPropsBasic & CommentListPropsToken;
/** Default property values for the CommentList component. @keywords comment list defaults maxDepth */
export declare const defaultsCommentList: {
    maxDepth: number;
};