// md5:0b912e8f3a9583ba1c49db44f4720ab3 true
import { type WidgetGridPropsBasic } from '@dxtmisha/constructor/WidgetGrid';
/** Available values for the `mode` property. @keywords WidgetGrid mode values props */
export declare const propsValues: {
    mode: string[];
};
type PropsToken = {
    editable?: boolean;
    mode?: 'auto' | 'dense' | 'free' | 'rows' | 'compact';
};
/** Type describing incoming properties. @keywords WidgetGrid props properties incoming */
export type WidgetGridProps = WidgetGridPropsBasic<WidgetProps> & PropsToken;
/** Default value for property. @keywords WidgetGrid defaults property values */
export declare const defaults: Record<never, never>;
export {};