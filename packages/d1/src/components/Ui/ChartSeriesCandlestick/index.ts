import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChartSeriesCandlestickEmits, ChartSeriesCandlestickSlots } from '@dxtmisha/constructor/ChartSeriesCandlestick'

import item from './D1ChartSeriesCandlestick.vue'

import type { ChartSeriesCandlestickProps } from './props'
export type { ChartSeriesCandlestickProps } from './props'

export const D1ChartSeriesCandlestick: DefineSetupFnComponent<
  ChartSeriesCandlestickProps,
  ShortEmitsToObject<ChartSeriesCandlestickEmits>,
  SlotsType<ChartSeriesCandlestickSlots>
> = item
