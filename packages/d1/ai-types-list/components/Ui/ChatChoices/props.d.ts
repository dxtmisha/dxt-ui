// md5:e47882c776a2e292b187a777e3a90d48 true
import { type ChatChoicesPropsBasic } from '@dxtmisha/constructor/ChatChoices';
/** Allowed values for component properties. @keywords props values options */
export declare const propsValues: {
    mode: string[];
    palette: string[];
};
type PropsToken = {
    disabled?: boolean;
    mode?: 'single' | 'multiple' | 'confirm';
    resolved?: boolean;
    compact?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties for ChatChoices component. @keywords chat choices props */
export type ChatChoicesProps = ChatChoicesPropsBasic<IconProps, ButtonProps> & PropsToken;
/** Default values for ChatChoices properties. @keywords defaults */
export declare const defaults: Record<never, never>;