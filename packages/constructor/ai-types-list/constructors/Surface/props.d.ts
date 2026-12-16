// md5:1a2fd756920a3cb3381335c68f47d7ac true
export type SurfacePropsToken = {};
/** Basic properties of the Surface component @keywords surface, props, tag */
export type SurfacePropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Cell extends CellPropsBasic = CellPropsBasic> = CellPropsInclude<Icon, Cell> & {
    /** HTML tag for the surface container */
    tag?: string;
};
export type SurfaceProps = SurfacePropsBasic & SurfacePropsToken;
/** Default property values for Surface @keywords surface, defaults */
export declare const defaultsSurface: {
    tag: string;
};