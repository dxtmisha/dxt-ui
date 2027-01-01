// md5:c9bc7f1adc2634d1e727ff7f8ff0ca18 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';

export type ChatListComponents = ChatListItemComponentInclude;

/** Available events emitted by the chat list. @keywords chat list events select selected */
export type ChatListEmits = {
    /** Fired when a conversation is selected. */
    'select': [id: ChatListItemId, item: ChatListData];
    /** Fired when the selected conversation changes. */
    'update:selected': [id: ChatListItemId];
};

export interface ChatListExpose extends ConstrExpose<HTMLDivElement, object> {}

export interface ChatListSlots {
    /** Content after the rows, e.g. a loading indicator. */
    default?(): any;
    /** Empty state content. */
    empty?(): any;
    /** Custom avatar for a row. @keywords chat list slot avatar */
    avatar?(props: ChatListSlotData): any;
    /** Replaces the last message preview of a row. @keywords chat list slot message */
    message?(props: ChatListSlotData): any;
    /** Extra marks next to the row time. @keywords chat list slot meta */
    meta?(props: ChatListSlotData): any;
}

export type ChatListClasses = {
    /** Root element classes. */
    main: ConstrClass;
    list: string;
    item: string;
    empty: string;
};