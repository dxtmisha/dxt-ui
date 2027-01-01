// md5:355a23da407fc33ecbae538b78df0d57 true
import type { MapControlMapTypePropsBasic } from '@dxtmisha/constructor/MapControlMapType';
/** Available values for the direction prop. @keywords propsValues direction */
export declare const propsValues: { direction: string[] };
type PropsToken = {
    direction?: 'vertical' | 'horizontal';
    disabled?: boolean;
};
/** Incoming props for MapControlMapType, combining base props and token options. @keywords MapControlMapType props direction disabled */
export type MapControlMapTypeProps = MapControlMapTypePropsBasic<ButtonProps, MenuProps> & PropsToken;
/** Default values for MapControlMapType props. @keywords defaults MapControlMapType */
export declare const defaults: Record<never, never>;