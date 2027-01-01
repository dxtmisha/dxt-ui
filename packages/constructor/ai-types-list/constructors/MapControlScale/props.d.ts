// md5:1c612a776d24883ee307ba4776f9e478 true
type MapControlScalePropsToken = {};
/** Basic properties of MapControlScale. @keywords MapControlScale props latitude zoom unit maxWidth */
export type MapControlScalePropsBasic = TextMapScalePropsInclude & {
    /** Explicit latitude in degrees; falls back to MapContext center. @keywords latitude MapContext */
    latitude?: number;
    /** Explicit zoom level; falls back to MapContext zoom. @keywords zoom MapContext */
    zoom?: number;
    /** Distance unit system. @keywords unit metric imperial */
    unit?: MapScaleUnit;
    /** Maximum scale bar width in pixels. @keywords maxWidth width */
    maxWidth?: number;
};
/** Incoming properties for MapControlScale. @keywords MapControlScale props */
export type MapControlScaleProps = MapControlScalePropsBasic & MapControlScalePropsToken;
/** Default property values for MapControlScale. @keywords MapControlScale defaults */
export declare const defaultsMapControlScale: {
    unit: string;
    maxWidth: number;
};