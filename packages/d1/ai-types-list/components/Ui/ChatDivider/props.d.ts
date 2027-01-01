// md5:47d0ccfb1c50c78a5dd73b460293ed42 true
import { type ChatDividerPropsBasic } from '@dxtmiha/constructor/ChatDivider';
/** Available values for chat divider properties @keywords chat_divider props_values type palette */
export declare const propsValues: {
    type: string[];
    palette: string[];
};
type PropsToken = {
    type?: 'date' | 'unread';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties for chat divider @keywords chat_divider props type palette */
export type ChatDividerProps = ChatDividerPropsBasic & PropsToken;
/** Default values for chat divider properties @keywords chat_divider defaults */
export declare const defaults: Record<never, never>;