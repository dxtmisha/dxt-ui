// md5:3a0ba033e1df4b98573658c9213e042b true
type CollageItemPropsToken = {
    compact?: boolean;
    focus?: boolean;
    selected?: boolean;
    span?: 'standard' | 'banner' | 'huge' | 'large' | 'tall' | 'wide';
};

/** Basic incoming properties for a collage item. @keywords collage, item, props */
export type CollageItemPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Image extends ImagePropsBasic = ImagePropsBasic, CollageBar extends CollageBarPropsBasic = CollageBarPropsBasic> = ImagePropsInclude<Image> & CollageBarPropsInclude<CollageBar> & EventClickProps & {
    /** Image size */
    size?: ImageProps['size'];
    /** Image coordinates for cropping or positioning */
    coordinator?: ImageProps['coordinator'];
    /** Image X position */
    x?: ImageProps['x'];
    /** Image Y position */
    y?: ImageProps['y'];
    /** HTML tag for the body element */
    tag?: string;
    /** Selection check indicator icon */
    iconCheck?: IconValue<Icon>;
};

export type CollageItemProps = CollageItemPropsBasic & CollageItemPropsToken;

/** Default property values for collage item. @keywords defaults, collage, item */
export declare const defaultsCollageItem: {
    span: string;
    tag: string;
};