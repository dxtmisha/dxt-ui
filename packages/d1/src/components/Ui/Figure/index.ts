import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { FigureEmits, FigureSlots } from '@dxtmisha/constructor/Figure'

import item from './D1Figure.vue'

import type { FigureProps } from './props'
export type { FigureProps } from './props'

export const D1Figure: DefineSetupFnComponent<
  FigureProps,
  ShortEmitsToObject<FigureEmits>,
  SlotsType<FigureSlots>
> = item
