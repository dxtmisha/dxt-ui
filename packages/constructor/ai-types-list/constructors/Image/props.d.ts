// md5:77dd59c3e6ab1a6e32d1a5585a7b3f36 true
type ImagePropsToken = {
  turn?: boolean;
  disabled?: boolean;
  hide?: boolean;
  adaptive?: boolean;
  static?: boolean;
  size?: 'auto' | 'contain' | 'cover';
};
/** Image source, layout, and loading properties. @keywords image props source layout loading */
export type ImagePropsBasic = {
  /** Icon name, image/PDF URL, File, binary buffer, or null to clear; image: prefix marks an explicit image path. @keywords image source value url file buffer */
  value?: string | File | ImageUint8ArrayType | null;
  /** Image URL. @keywords image url source */
  url?: string;
  /** Adaptive group for different resolutions. @keywords adaptive group responsive resolution */
  adaptiveGroup?: string;
  /** Always enable adaptivity. @keywords adaptive always responsive */
  adaptiveAlways?: boolean;
  /** Image object width. @keywords width object size */
  objectWidth?: string | number;
  /** Image object height. @keywords height object size */
  objectHeight?: string | number;
  /** Image coordinates for cropping or positioning. @keywords coordinator coordinates crop position */
  coordinator?: ImageCoordinatorItem;
  /** X position. @keywords x position offset */
  x?: string | number;
  /** Y position. @keywords y position offset */
  y?: string | number;
  /** Use an img tag instead of a background image. @keywords img tag background */
  tagImg?: boolean;
  /** Source set for different resolutions. @keywords srcset responsive sources */
  srcset?: string | Record<string, string>;
  /** Picture sources for different resolutions using a picture tag. @warning Object keys must be all numbers or all strings with units. @keywords picture sources responsive */
  picture?: ImagePicture;
  /** Alt text. @keywords alt accessibility text */
  alt?: string;
  /** Enable lazy loading. @keywords lazy loading */
  lazy?: boolean;
  /** Preload offset. @keywords preload offset */
  preloadOffset?: string;
  /** Image fetch priority. @keywords fetch priority loading */
  fetchPriority?: ImageAttrs['fetchPriority'];
  /** Image decoding hint. @keywords decoding hint loading */
  decoding?: ImageAttrs['decoding'];
};
/** Incoming image properties. @keywords image props */
export type ImageProps = ImagePropsBasic & ImagePropsToken;
/** Default image property values. @keywords defaults image */
export declare const defaultsImage: {
  adaptiveGroup: string;
  preloadOffset: string;
};