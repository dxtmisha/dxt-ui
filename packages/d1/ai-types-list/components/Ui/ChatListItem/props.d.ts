// md5:442b2696304407ca40d3b49bc65b1ed8 true
import { type ChatListItemPropsBasic } from '@dxtmisha/constructor/ChatListItem';
/** Available palette values for ChatListItem. @keywords ChatListItem palette propsValues */
export declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    focus?: boolean;
    disabled?: boolean;
    selected?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Props for ChatListItem, combining base props with UI state tokens. @keywords ChatListItem props avatar badge palette */
export type ChatListItemProps = ChatListItemPropsBasic<AvatarProps, BadgeProps> & PropsToken;
/** Default values for ChatListItem props. @keywords ChatListItem defaults */
export declare const defaults: Record<never, never>;