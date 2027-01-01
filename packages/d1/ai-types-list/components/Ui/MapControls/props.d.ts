// md5:174730299f7fa68577eac9cd918c10ef true
import { type MapControlsPropsBasic } from '@dxtmisha/constructor/MapControls';
/** Allowed property values for map controls. @keywords propsValues map controls position direction */
export declare const propsValues: {
    position: string[];
    direction: string[];
};
type PropsToken = {
    position?: 'topStart' | 'topEnd' | 'bottomStart' | 'bottomEnd';
    direction?: 'vertical' | 'horizontal';
    disabled?: boolean;
};
/** Map controls component props. @keywords map controls props properties */
export type MapControlsProps = MapControlsPropsBasic<ButtonProps, MapControlZoomProps, MapControlGeolocationProps, MapControlMapTypeProps, MapControlScaleProps> & PropsToken;
/** Default values for map controls properties. @keywords defaults map controls */
export declare const defaults: Record<never, never>;