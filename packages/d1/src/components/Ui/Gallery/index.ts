import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { GalleryEmits, GallerySlots } from '@dxtmisha/constructor/Gallery'

import item from './D1Gallery.vue'

import type { GalleryProps } from './props'
export type { GalleryProps } from './props'

export const D1Gallery: DefineSetupFnComponent<
  GalleryProps,
  ShortEmitsToObject<GalleryEmits>,
  SlotsType<GallerySlots>
> = item
