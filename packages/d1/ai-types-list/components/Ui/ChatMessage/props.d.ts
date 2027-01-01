// md5:57d42109c3cf1c445526ea650d901c5c true
export declare const propsValues: {
    role: string[];
    align: string[];
    layout: string[];
    status: string[];
    palette: string[];
};
type PropsToken = {
    role?: 'user' | 'assistant' | 'operator' | 'system';
    align?: 'incoming' | 'outgoing' | 'center';
    layout?: 'bubbles' | 'feed';
    status?: 'sending' | 'sent' | 'delivered' | 'read' | 'thinking' | 'streaming' | 'error';
    grouped?: boolean;
    highlighted?: boolean;
    selected?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming chat message properties with token options. @keywords chat message props role align layout status palette grouped highlighted selected */
export type ChatMessageProps = ChatMessagePropsBasic<IconProps, ButtonProps, AvatarProps, BadgeProps, ChatQuoteProps, ChatChoicesProps, InputFileItemProps> & PropsToken;
/** Default values for chat message properties. @keywords chat message defaults */
export declare const defaults: Record<never, never>;