import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ImageZoomEmits, ImageZoomSlots } from '@dxtmisha/constructor/ImageZoom'

import item from './D1ImageZoom.vue'

import type { ImageZoomProps } from './props'
export type { ImageZoomProps } from './props'

export const D1ImageZoom: DefineSetupFnComponent<
  ImageZoomProps,
  ShortEmitsToObject<ImageZoomEmits>,
  SlotsType<ImageZoomSlots>
> = item
