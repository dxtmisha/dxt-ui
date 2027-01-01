// md5:6441aefc22474a23b1171736527904b7 true
import { type ChatComposerPropsBasic } from '@dxtmisha/constructor/ChatComposer';

/** Available prop value lists @keywords prop values palette */
export declare const propsValues: {
    palette: string[];
};
/** Incoming token state props for ChatComposer @keywords chat composer token props disabled quoteInline streaming readonly palette */
type PropsToken = {
    disabled?: boolean;
    quoteInline?: boolean;
    streaming?: boolean;
    readonly?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** ChatComposer incoming props combining base props with token states @keywords chat composer props token */
export type ChatComposerProps = ChatComposerPropsBasic<IconProps, ButtonProps, ChatQuoteProps, InputFileItemProps, TextareaAutosizeProps> & PropsToken;
/** Default property values @keywords chat composer defaults */
export declare const defaults: Record<never, never>;