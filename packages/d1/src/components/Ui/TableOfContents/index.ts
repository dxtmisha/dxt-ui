import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { TableOfContentsEmits, TableOfContentsSlots } from '@dxtmisha/constructor/TableOfContents'

import item from './D1TableOfContents.vue'

import type { TableOfContentsProps } from './props'
export type { TableOfContentsProps } from './props'

export const D1TableOfContents: DefineSetupFnComponent<
  TableOfContentsProps,
  ShortEmitsToObject<TableOfContentsEmits>,
  SlotsType<TableOfContentsSlots>
> = item
