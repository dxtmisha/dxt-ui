// md5:1ae2e2d01d5516126dcc5c48ef171bbe true
/** Comment node with nested replies; recursive tree structure. @keywords comment, list, tree, replies, recursive */
export type CommentListData = CommentPropsBasic & {
    id: CommentId;
    disabled?: boolean;
    replies?: readonly CommentListData[];
};
/** Comment prepared for rendering with flattened reply nodes. @keywords comment, list, node, render, tree */
export type CommentListNode = {
    item: CommentListData;
    replies: CommentListNode[];
};
/** Slot data passed to CommentList row slots. @keywords comment, list, slot, row, data */
export type CommentListSlotData = CommentSlotData;