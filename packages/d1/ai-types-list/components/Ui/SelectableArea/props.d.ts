// md5:18e5ed818ebe81202b347a481aba9aed true
import { type SelectableAreaPropsBasic } from '@dxtmisha/constructor/SelectableArea';
export declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties for SelectableArea, combining base props with palette token. @keywords SelectableArea props palette */
export type SelectableAreaProps = SelectableAreaPropsBasic & PropsToken;
/** Default values for SelectableArea properties (empty). @keywords SelectableArea defaults */
export declare const defaults: Record<never, never>;
export {};