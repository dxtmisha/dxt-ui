import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChartSparklineEmits, ChartSparklineSlots } from '@dxtmisha/constructor/ChartSparkline'

import item from './D1ChartSparkline.vue'

import type { ChartSparklineProps } from './props'
export type { ChartSparklineProps } from './props'

export const D1ChartSparkline: DefineSetupFnComponent<
  ChartSparklineProps,
  ShortEmitsToObject<ChartSparklineEmits>,
  SlotsType<ChartSparklineSlots>
> = item
