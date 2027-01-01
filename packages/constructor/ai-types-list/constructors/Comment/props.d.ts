// md5:b5706ac66cd097eedb4e2f2b13f75f8f true
type CommentPropsToken = {
    disabled?: boolean;
};
/** Basic properties of the Comment component including content, author, avatar, time, likes and action buttons. @keywords comment props basic */
export type CommentPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic, Avatar extends AvatarPropsBasic = AvatarPropsBasic, Rating extends RatingPropsBasic = RatingPropsBasic> = ButtonPropsInclude<Button> & RatingPropsInclude<Rating> & TextDeletePropsInclude & TextEditPropsInclude & TextLikePropsInclude & TextReplyPropsInclude & {
    /** Comment identifier */
    id?: CommentId;
    /** Author name */
    authorName?: string;
    /** Avatar image URL or Avatar properties */
    avatar?: string | ConstrBind<Avatar>;
    /** Additional attributes for Avatar */
    avatarAttrs?: ConstrBind<Avatar>;
    /** Formatted time */
    time?: string;
    /** Full date and time for the 'title' attribute */
    timeTitle?: string;
    /** Text of the comment */
    content?: string;
    /** Number of likes */
    likes?: NumberOrString;
    /** Whether the current user liked the comment */
    liked?: boolean;
    /** Shows the like button */
    likeable?: boolean;
    /** Shows the reply button */
    replyable?: boolean;
    /** Shows the edit button */
    editable?: boolean;
    /** Shows the delete button */
    removable?: boolean;
    /** Icon of the like button */
    iconLike?: IconValue<Icon>;
    /** Icon of the reply button */
    iconReply?: IconValue<Icon>;
    /** Icon of the edit button */
    iconEdit?: IconValue<Icon>;
    /** Icon of the delete button */
    iconRemove?: IconValue<Icon>;
};
export type CommentProps = CommentPropsBasic & CommentPropsToken;
/** Default values for Comment component icon properties. @keywords comment defaults icons */
export declare const defaultsComment: {
    iconEdit: string;
    iconLike: string;
    iconRemove: string;
    iconReply: string;
};