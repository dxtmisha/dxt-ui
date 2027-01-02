// md5:5b75f65e5fa1591e2ab3e3ee9a80efd7 true
type FigurePropsToken = {};
/** Basic properties of the Figure component @keywords figure props basic image caption source */
export type FigurePropsBasic<Image extends ImagePropsBasic = ImagePropsBasic> = ImagePropsInclude<Image> & SkeletonPropsInclude & TextSourcePropsInclude & {
    /** Caption under the media @keywords caption media description */
    caption?: string;
    /** Name of the source or author of the media @keywords source author media credit */
    source?: string;
    /** Address of the source @keywords source href url link */
    sourceHref?: string;
};
/** Incoming properties for Figure @keywords figure props incoming */
export type FigureProps = FigurePropsBasic & FigurePropsToken;
/** Default property values for Figure @keywords defaults figure default */
export declare const defaultsFigure: {};