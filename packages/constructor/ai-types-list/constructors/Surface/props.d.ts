// md5:dd63772bef7b9a20a41e0f0cbbf8598d true
/** Surface design token properties. @keywords surface tokens design */
type SurfacePropsToken = {};
/** Basic properties of the Surface component. @keywords surface props basic container */
export type SurfacePropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Cell extends CellPropsBasic = CellPropsBasic> = CellPropsInclude<Icon, Cell> & {
    /** HTML tag for the surface container. @keywords tag html element */
    tag?: string;
};
/** Incoming properties of the Surface component. @keywords surface props */
export type SurfaceProps = SurfacePropsBasic & SurfacePropsToken;
/** Default values for Surface properties. @keywords surface defaults */
export declare const defaultsSurface: {
    tag: string;
};
export {};