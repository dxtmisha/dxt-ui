// md5:dccb9c1d7a384aea7c01dc90d13840ca true
import { type ChatPropsBasic } from '@dxtmisha/constructor/Chat';
/** Available option values for Chat properties. @keywords Chat propsValues options layout palette */
export declare const propsValues: {
    layout: string[];
    palette: string[];
};
/** Token-based visual properties of Chat. @keywords Chat token props layout compact bordered fullHeight palette */
type PropsToken = {
    layout?: 'bubbles' | 'feed';
    compact?: boolean;
    bordered?: boolean;
    fullHeight?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties of the Chat component. @keywords Chat props properties */
export type ChatProps = ChatPropsBasic<IconProps, ButtonProps, BadgeProps, ScrollbarProps, ChatMessageProps, ChatComposerProps> & PropsToken;
/** Default values for Chat properties. @keywords Chat defaults properties */
export declare const defaults: Record<never, never>;
export {};