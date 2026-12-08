// md5:aff0d04c4f66780cddd8756f58a8efb0 true
/** Design token properties for grid item column span and alignment. @keywords grid item, token, span, align */
type GridItemPropsToken = {
    base?: '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12';
    align?: 'center' | 'top' | 'bottom' | 'stretch' | 'baseline' | 'start' | 'end';
};
export type GridItemPropsBasic = {};
/** Grid item component properties. @keywords grid item, props */
export type GridItemProps = GridItemPropsBasic & GridItemPropsToken;
/** Default property values for GridItem. @keywords grid item, defaults */
export declare const defaultsGridItem: {
    base: string;
};