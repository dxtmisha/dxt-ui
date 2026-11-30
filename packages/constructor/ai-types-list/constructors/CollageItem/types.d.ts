// md5:951881a78e392959db6902130161ab54 true
import type { ConstrClass } from '@dxtmisha/functional';

export type CollageItemComponents = ImageComponentInclude & IconComponentInclude & CollageBarComponentInclude;

export type CollageItemEmits = EventClickEmits & {
  /** Triggered when the image is loaded. @keywords load, image */
  load: [image: ImageEventData];
};

export interface CollageItemExpose extends EventClickExpose {
  /** Gets computed height factor. @keywords height, factor */
  getHeight?(): number | undefined;
  /** Gets computed width factor. @keywords width, factor */
  getWidth?(): number | undefined;
}

export interface CollageItemSlots extends CollageBarSlotsInclude {}

export type CollageItemClasses = {
  main: ConstrClass;
  body: string;
  image: string;
  icon: string;
  collageBar: string;
};