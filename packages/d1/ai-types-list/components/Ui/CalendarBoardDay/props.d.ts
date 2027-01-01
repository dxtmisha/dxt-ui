// md5:0701aee4559af677e990627b75b76f57 true
export declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    bordered?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Props for calendar board day component, combining base props with visual state tokens. @keywords calendar board day props type */
export type CalendarBoardDayProps = CalendarBoardDayPropsBasic<CalendarEventProps, ScrollbarProps> & PropsToken;
/** Default prop values for calendar board day. @keywords calendar board day defaults */
export declare const defaults: Record<never, never>;