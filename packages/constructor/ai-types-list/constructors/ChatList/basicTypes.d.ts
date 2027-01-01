// md5:d453790f7d6138ed226c651dc0d455f0 true
/** One conversation entry in the list. @keywords chat list item conversation dialog data */
export type ChatListData = ChatListItemPropsBasic & {
    /** Unique conversation identifier within the list. @keywords id conversation identifier unique */
    id: ChatListItemId;
    /** Whether the row cannot be selected. @keywords disabled selection row */
    disabled?: boolean;
};
/** Slot data passed to ChatList rows. @keywords chat list slot data row */
export type ChatListSlotData = ChatListItemSlotData;