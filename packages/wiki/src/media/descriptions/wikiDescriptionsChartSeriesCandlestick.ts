import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChartSeriesCandlestick component properties
 *
 * Описания свойств компонента ChartSeriesCandlestick
 */
export const wikiDescriptionsChartSeriesCandlestick: StorybookComponentsDescriptionItem = {
  name: 'ChartSeriesCandlestick',
  description: {
    en: 'Financial OHLC candlestick chart series rendering high/low wicks and open/close bodies with automatic bullish, bearish, and neutral trend styling',
    ru: 'Финансовая серия японских свечей OHLC с фитилями high/low и телами open/close с автоматическим выделением роста, падения и нейтрального значения'
  },
  possibilities: {
    en: [
      'OHLC data support (open, high, low, close) with automatic min/max scaling',
      'filled and hollow bullish candle styles via candleStyle',
      'semantic bullish, bearish, and doji states with palettePositive and paletteNegative overrides',
      'supports vertical (direction="x") and horizontal (direction="y") axes'
    ],
    ru: [
      'поддержка данных OHLC (open, high, low, close) с автоматическим масштабированием',
      'стили заполненных и полых растущих свечей через candleStyle',
      'семантические состояния роста, падения и доджи с переопределением palettePositive и paletteNegative',
      'поддержка вертикальной и горизонтальной ориентации осей'
    ]
  },
  render: `
    <div style="position: relative; width: 320px; height: 180px;">
      <DesignComponent
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 3"
        :min-y="args.minY ?? 85"
        :max-y="args.maxY ?? 135"
        :data="args.data ?? [{ x: 0, open: 100, high: 120, low: 95, close: 115 }, { x: 1, open: 115, high: 118, low: 96, close: 102 }, { x: 2, open: 102, high: 112, low: 98, close: 102 }, { x: 3, open: 104, high: 130, low: 101, close: 126 }]"
      />
    </div>
  `,
  play: `
const component = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('aria-hidden', 'true')
await expect(component?.querySelectorAll('.design-component__item').length).toBe(4)
  `,
  stories: [
    {
      id: 'ChartSeriesCandlestickTestHollowAndStatuses',
      name: {
        en: 'Test: Hollow style and trend statuses',
        ru: 'Тест: Полый стиль и статусы тренда'
      },
      propsName: ['candleStyle', 'focusIndex', 'data'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">hollow</div>
            <DesignComponent
              data-testid="candlestick-test"
              :width="240"
              :height="140"
              candle-style="hollow"
              :focus-index="0"
              :min-x="0"
              :max-x="2"
              :min-y="85"
              :max-y="130"
              :data="[{ x: 0, open: 95, high: 120, low: 90, close: 115 }, { x: 1, open: 115, high: 118, low: 95, close: 100 }, { x: 2, open: 105, high: 112, low: 98, close: 105 }]"
            />
          </div>
        </div>
      `,
      play: `
const element = canvasElement.querySelector('[data-testid="candlestick-test"]')
const items = element?.querySelectorAll('.design-component__item')
await expect(items?.length).toBe(3)
await expect(items?.[0]).toHaveClass('design-component__item--positive')
await expect(items?.[1]).toHaveClass('design-component__item--negative')
await expect(items?.[2]).toHaveClass('design-component__item--neutral')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChartSeriesCandlestick'} type={'chartSeriesCandlestick'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item" style="position: relative; width: 240px; height: 140px;">
  <DesignComponent v-bind="args" :width="240" :height="140" :min-x="0" :max-x="2" :min-y="85" :max-y="130" :data="[{ x: 0, open: 98, high: 120, low: 92, close: 114 }, { x: 1, open: 114, high: 118, low: 96, close: 102 }, { x: 2, open: 102, high: 126, low: 99, close: 122 }]"/>
</div>
    `,
    description: 'Financial OHLC candlestick series with high/low wicks, open/close bodies, filled/hollow presets, and semantic trend states.'
  }
}
