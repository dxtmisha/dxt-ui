import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiMapControlScale object contains descriptions of properties for the MapControlScale component.
 *
 * Объект wikiMapControlScale содержит описания свойств для компонента MapControlScale.
 */
export const wikiMapControlScale: StorybookArgsToList = {
  'mapControlScale.latitude': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Explicit latitude in degrees for geodesic meters-per-pixel computation (falls back to Map center)',
        ru: 'Явная широта в градусах для геодезического расчёта метров на пиксель (по умолчанию из центра Map)'
      }
    }
  },
  'mapControlScale.zoom': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Explicit zoom level override for scale computation (falls back to Map zoom)',
        ru: 'Явное переопределение масштаба для расчёта линейки (по умолчанию из контекста Map)'
      }
    }
  },
  'mapControlScale.unit': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      options: ['metric', 'imperial'],
      description: {
        en: 'Measurement unit system: metric (m/km) or imperial (ft/mi)',
        ru: 'Система единиц измерения: метрическая (м/км) или имперская (футы/мили)'
      }
    }
  },
  'mapControlScale.maxWidth': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Maximum pixel width used when selecting the rounded geodesic scale step',
        ru: 'Максимальная ширина линейки в пикселях для выбора округлённого шага расстояния'
      }
    }
  }
}
