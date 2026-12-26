import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiChartLegend object contains descriptions of properties for the ChartLegend component
 *
 * Объект wikiChartLegend содержит описание свойств для компонента ChartLegend
 */
export const wikiChartLegend: StorybookArgsToList = {
  'chartLegend.items': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Explicit legend entries overriding injected Chart series',
        ru: 'Явный список элементов легенды, переопределяющий серии Chart'
      }
    },
    hide: true
  }
}
