// md5:ae9b09f859fda8a6d8db4c19a6964e47 true
/** Image design token props: toggles for turn, disabled, hide, adaptivity, static mode, and fit size. @keywords image token turn disabled hide adaptive static size */
type ImagePropsToken = {
    turn?: boolean;
    disabled?: boolean;
    hide?: boolean;
    adaptive?: boolean;
    static?: boolean;
    size?: 'auto' | 'contain' | 'cover';
};
/** Image source, layout, and loading props. @keywords image props value url srcset picture alt lazy preload */
export type ImagePropsBasic = {
    /** Icon name, image or PDF URL, File, binary buffer, or null to clear; "image:photo.png" forces an explicit image path. @keywords value source icon url file buffer clear */
    value?: string | File | ImageUint8ArrayType | null;
    /** Image URL. @keywords url image link */
    url?: string;
    /** Adaptive group key used to pick resolution-specific assets. @keywords adaptive group resolution */
    adaptiveGroup?: string;
    /** Always apply adaptivity. @keywords adaptive always */
    adaptiveAlways?: boolean;
    /** Rendered image object width. @keywords object width size */
    objectWidth?: string | number;
    /** Rendered image object height. @keywords object height size */
    objectHeight?: string | number;
    /** Image coordinates used for cropping or positioning. @keywords coordinator coordinates crop position */
    coordinator?: ImageCoordinatorItem;
    /** Horizontal position. @keywords x position offset */
    x?: string | number;
    /** Vertical position. @keywords y position offset */
    y?: string | number;
    /** Render an `<img>` tag instead of a background image. @keywords tagImg img background */
    tagImg?: boolean;
    /** Responsive source set: srcset string or map of resolution to source. @keywords srcset responsive resolution */
    srcset?: string | Record<string, string>;
    /** `<picture>` sources per resolution. @warning Object keys must be all numbers or all unit strings. @keywords picture sources responsive media */
    picture?: ImagePicture;
    /** Alternative text. @keywords alt text accessibility */
    alt?: string;
    /** Enable lazy loading. @keywords lazy loading defer */
    lazy?: boolean;
    /** Preload distance before the image enters the viewport. @keywords preload offset distance */
    preloadOffset?: string;
    /** Fetch priority hint: low, high, or auto. @keywords fetchPriority priority loading */
    fetchPriority?: ImageAttrs['fetchPriority'];
    /** Decoding hint: sync, async, or auto. @keywords decoding async sync */
    decoding?: ImageAttrs['decoding'];
} & TextPdfPropsInclude;
/** Incoming image properties. @keywords image props incoming */
export type ImageProps = ImagePropsBasic & ImagePropsToken;
/** Default values for image properties. @keywords defaults image adaptiveGroup preloadOffset */
export declare const defaultsImage: {
    adaptiveGroup: string;
    preloadOffset: string;
};