import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { GalleryThumbnailsEmits, GalleryThumbnailsSlots } from '@dxtmisha/constructor/GalleryThumbnails'

import item from './D1GalleryThumbnails.vue'

import type { GalleryThumbnailsProps } from './props'
export type { GalleryThumbnailsProps } from './props'

export const D1GalleryThumbnails: DefineSetupFnComponent<
  GalleryThumbnailsProps,
  ShortEmitsToObject<GalleryThumbnailsEmits>,
  SlotsType<GalleryThumbnailsSlots>
> = item
