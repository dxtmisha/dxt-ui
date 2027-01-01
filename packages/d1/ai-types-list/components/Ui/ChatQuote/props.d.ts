// md5:40e746e786b1f1da8dae72e323cffb38 true
declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    disabled?: boolean;
    inline?: boolean;
    clickable?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming ChatQuote properties including palette, clickable, inline, and disabled tokens. @keywords chatQuote props properties token palette */
export type ChatQuoteProps = ChatQuotePropsBasic<IconProps> & PropsToken;
/** Default values for ChatQuote properties. @keywords chatQuote defaults */
export declare const defaults: Record<never, never>;
export {};