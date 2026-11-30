// md5:9d28b2bc945686c8f4baf5eb7aefd692 true
type GridItemPropsToken = {
    base?: '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12';
    align?: 'center' | 'top' | 'bottom' | 'stretch' | 'baseline' | 'start' | 'end';
};
export type GridItemPropsBasic = {};
/** GridItem component properties. @keywords grid, item, props */
export type GridItemProps = GridItemPropsBasic & GridItemPropsToken;
/** Default property values for GridItem. @keywords grid, item, defaults */
export declare const defaultsGridItem: {
    base: string;
};