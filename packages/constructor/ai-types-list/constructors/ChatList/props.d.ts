// md5:6a58a13aa71513ccaf9533ba0caafeaf true
type ChatListPropsToken = {};
/** Basic properties of the ChatList component. */
export type ChatListPropsBasic<ChatListItem extends ChatListItemPropsBasic = ChatListItemPropsBasic> = AriaLabelPropsInclude & ChatListItemPropsInclude<ChatListItem> & TextChatEmptyPropsInclude & {
    /** List of conversations to render. @keywords chat list conversations data items */
    list?: readonly ChatListData[];
    /** Identifier of the selected conversation, bound via 'v-model:selected'. @keywords selected conversation id v-model active */
    selected?: ChatListItemId;
};
/** Type describing incoming properties of the ChatList component. @keywords chat list props incoming */
export type ChatListProps = ChatListPropsBasic & ChatListPropsToken;
/** Default values for ChatList properties. @keywords chat list defaults */
export declare const defaultsChatList: {};