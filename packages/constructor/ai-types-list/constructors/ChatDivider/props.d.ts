// md5:e673784728a72445125ef839f9b33d44 true
type ChatDividerPropsToken = {
  /** Divider variant: date separator or unread marker */
  type?: 'date' | 'unread';
};
export type ChatDividerPropsBasic = TextUnreadMessagesPropsInclude & {
  /** Centered text or date shown between divider lines */
  label?: string;
};
/** Incoming component properties */
export type ChatDividerProps = ChatDividerPropsBasic & ChatDividerPropsToken;
/** Default property values for the ChatDivider component */
export declare const defaultsChatDivider: {
  type: string;
};