// md5:9f00953df00fb0cbaff9c44c2fc755bf true
import type { MapType } from '@dxtmisha/maps';
type MapControlMapTypePropsToken = {
    direction?: 'vertical' | 'horizontal';
    disabled?: boolean;
};
/** Properties for the MapControlMapType component, combining button, menu, model and text props with map layer controls. @keywords MapControlMapType props map layers mode direction disabled icon */
export type MapControlMapTypePropsBasic<Button extends ButtonPropsBasic = ButtonPropsBasic, Menu extends MenuPropsBasic = MenuPropsBasic> = ButtonPropsInclude<Button> & MenuPropsInclude<Menu> & ModelPropsMapType & TextMapTypePropsInclude & TextMapRoadmapPropsInclude & TextMapSatellitePropsInclude & TextMapHybridPropsInclude & TextMapTerrainPropsInclude & {
    /** Available map layer types. @keywords types map layers */
    types?: readonly MapType[];
    /** Presentation mode: 'menu' dropdown or inline 'buttons'. @keywords mode menu buttons */
    mode?: MapControlMapTypeMode;
    /** Layout direction in buttons mode. @keywords direction layout */
    direction?: MapControlDirection;
    /** Disabled state. @keywords disabled */
    disabled?: boolean;
    /** Custom icon for menu trigger button. @keywords icon menu */
    iconMapType?: IconValue;
};
export type MapControlMapTypeProps = MapControlMapTypePropsBasic & MapControlMapTypePropsToken;
/** Default property values for MapControlMapType. @keywords defaults MapControlMapType direction mode icon */
export declare const defaultsMapControlMapType: {
    direction: string;
    mode: string;
    iconMapType: string;
};