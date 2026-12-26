// md5:9cc2f0a00a57baf75473be2b47c2425e true
import type { HTMLAttributes, ImgHTMLAttributes, SourceHTMLAttributes, VNodeProps } from 'vue';
import type { ConstrBind, ConstrClass, ConstrStyles, Undefined } from '@dxtmisha/functional';

/** Enumeration of image types @keywords image types enum */
export declare enum ImageTypeValue {
    /** PDF file */
    pdf = "pdf",
    /** Generic file */
    file = "file",
    /** Array of values */
    array = "array",
    /** Direct link to an image */
    image = "image",
    /** Flag icon */
    flag = "flag",
    /** Compressed flag icon */
    flagCompressed = "flag-compressed",
    /** Solid color */
    color = "color",
    /** Publicly available link */
    public = "public",
    /** Filled style */
    filled = "filled",
    /** Outlined style */
    outlined = "outlined",
    /** Rounded style */
    round = "round",
    /** Sharp style */
    sharp = "sharp",
    /** Two-tone style */
    twoTone = "two-tone",
    /** Material design icon */
    material = "material",
    /** Generic icon */
    icon = "icon"
}

/** Image type item */
export type ImageTypeItem = ImageTypeValue | Undefined;

/** Image value type */
export type ImageValue<Image extends ImagePropsBasic = ImagePropsBasic> = string | ConstrBind<Image> | null;

/** Image scaling axes */
export declare enum ImageAdaptiveItemType {
    /** Scaling by X axis */
    x = "x",
    /** Scaling by Y axis */
    y = "y"
}

/** Full coordinate tuple [top, right, bottom, left] */
export type ImageCoordinatorItemFull = [number, number, number, number];

/** Image coordinator item type */
export type ImageCoordinatorItem = readonly [number] | readonly [number, number] | readonly [number, number, number] | readonly [number, number, number, number] | Undefined;

/** Image size type */
export type ImageSize<T = number> = {
    /** Width */
    width: T;
    /** Height */
    height: T;
};

/** Storage structure for adaptive group */
export type ImageAdaptiveGroupStorage = {
    /** List of all tracked adaptive items */
    objects: ImageAdaptiveItem[];
    /** List of currently calculated adaptive items */
    objectsAdaptive: ImageAdaptiveItem[];
    /** Flag for tracking frame calculation time */
    time?: boolean;
};

/** Parameters for an uploaded image or one available by direct link */
export type ImageItem = ImageSize & {
    /** Image element */
    image: HTMLImageElement;
    /** Source URL */
    src: string;
};

/** Image event item type */
export type ImageEventItem = ImageItem | string | undefined;

/** Image event type */
export type ImageEventType = {
    /** Event type */
    type: ImageTypeItem;
};

/** Image event data type */
export type ImageEventData = ImageEventType & {
    /** Image event data */
    image: ImageEventItem;
};

/** Image Uint8Array type */
export type ImageUint8ArrayType = Uint8Array<ArrayBuffer> | ArrayBuffer;

/** Picture source attributes and virtual node key */
export interface ImagePictureItem extends Pick<SourceHTMLAttributes, 'media' | 'sizes' | 'src' | 'srcset' | 'type'>, Pick<VNodeProps, 'key'> {
    /** Source image width */
    width?: ImgHTMLAttributes['width'];
    /** Source image height */
    height?: ImgHTMLAttributes['height'];
}

/** List of image picture items */
export type ImagePictureList = ImagePictureItem[];

/**
 * Image picture type.
 * @note When using Record, pass either only numeric keys (auto-reversed) or only string keys with units.
 * @keywords picture record list srcset
 */
export type ImagePicture = Record<string, string> | ImagePictureList;

/** Image element type */
export type ImageElement = HTMLElement | undefined;

/** Native image bindings */
export interface ImageAttrs extends Omit<ImgHTMLAttributes, 'loading' | 'src'>, Pick<VNodeProps, 'key'> {
    /** Image URL or absent source */
    src?: string | null;
    /** Loading mode, including automatic fallback */
    loading?: ImgHTMLAttributes['loading'] | 'auto';
    /** Fetch priority bound through the DOM property */
    fetchPriority?: ImgHTMLAttributes['fetchpriority'];
}

/** Root renderer bindings */
export interface ImageRootAttrs extends Omit<HTMLAttributes, keyof AriaList | 'class' | 'style'>, AriaList, Pick<VNodeProps, 'key' | 'ref'> {
    /** Design system classes */
    class?: ConstrClass;
    /** Design system styles */
    style?: ConstrStyles;
}

/** Image root bindings */
export type ImageBinds = AriaList & {
    /** Automatic translation policy */
    translate: 'no';
};

/** Image value element bindings */
export type ImageValueBinds = {
    /** Value element key */
    key: 'value';
    /** Current image data */
    data: ImageEventItem;
};

/** Image component inclusion type */
export type ImageComponentInclude = {
    /** Image component configuration */
    image?: object;
};

/** Image emits inclusion type */
export type ImageEmitsInclude = Pick<ImageEmits, 'load'>;

/** Image props inclusion type */
export type ImagePropsInclude<Image extends ImagePropsBasic = ImagePropsBasic> = {
    /** Image value or attributes */
    image?: string | ConstrBind<Image>;
    /** Additional image parameters */
    imageAttrs?: ConstrBind<Image>;
};