// md5:21c4f2e5c94397922f1a7acad1032d68 true
import { type CalendarBoardViewsPropsBasic } from '@dxtmisha/constructor/CalendarBoardViews';
/** Predefined property values. @keywords props values palette */
export declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    disabled?: boolean;
    readonly?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Props for CalendarBoardViews: base view props combined with state tokens (disabled, readonly) and palette selection. @keywords calendar board views props palette disabled readonly token */
export type CalendarBoardViewsProps = CalendarBoardViewsPropsBasic<SegmentControlProps> & PropsToken;
/** Default property values. @keywords defaults */
export declare const defaults: Record<never, never>;
export {};