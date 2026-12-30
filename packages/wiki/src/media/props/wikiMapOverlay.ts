import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiMapOverlay object contains descriptions of properties for the MapOverlay component.
 *
 * Объект wikiMapOverlay содержит описания свойств для компонента MapOverlay.
 */
export const wikiMapOverlay: StorybookArgsToList = {
  'mapOverlay.id': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Stable identifier of the overlay registered inside parent Map',
        ru: 'Постоянный идентификатор геометрического слоя, регистрируемого в родительском Map'
      }
    }
  },
  'mapOverlay.type': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      options: ['polyline', 'polygon', 'circle'],
      description: {
        en: 'Geometry type rendered by the map provider',
        ru: 'Тип геометрической фигуры, отрисовываемой провайдером карты'
      }
    }
  },
  'mapOverlay.points': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Ordered array of geographic coordinates for polyline or polygon overlays',
        ru: 'Упорядоченный массив географических координат вершин для полилинии или многоугольника'
      }
    }
  },
  'mapOverlay.center': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Center coordinates for circle overlays',
        ru: 'Координаты центра для кругового слоя'
      }
    }
  },
  'mapOverlay.radius': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Circle radius in meters',
        ru: 'Радиус окружности в метрах'
      }
    }
  },
  'mapOverlay.color': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Stroke color for polyline overlays',
        ru: 'Цвет линии для полилинии'
      }
    }
  },
  'mapOverlay.weight': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Stroke width in pixels for polyline overlays',
        ru: 'Толщина полилинии в пикселях'
      }
    }
  },
  'mapOverlay.opacity': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Stroke opacity (0 to 1) for polyline overlays',
        ru: 'Прозрачность полилинии (от 0 до 1)'
      }
    }
  },
  'mapOverlay.dashed': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Draws a polyline with a dashed pattern',
        ru: 'Отрисовывает полилинию пунктирной линией'
      }
    }
  },
  'mapOverlay.strokeColor': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Border stroke color for polygon and circle overlays',
        ru: 'Цвет границы для многоугольника и круга'
      }
    }
  },
  'mapOverlay.strokeWeight': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Border stroke width in pixels for polygon and circle overlays',
        ru: 'Толщина границы в пикселях для многоугольника и круга'
      }
    }
  },
  'mapOverlay.strokeOpacity': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Border stroke opacity (0 to 1) for polygon and circle overlays',
        ru: 'Прозрачность границы (от 0 до 1) для многоугольника и круга'
      }
    }
  },
  'mapOverlay.fillColor': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Interior fill color for polygon and circle overlays',
        ru: 'Цвет заливки для многоугольника и круга'
      }
    }
  },
  'mapOverlay.fillOpacity': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Interior fill opacity (0 to 1) for polygon and circle overlays',
        ru: 'Прозрачность заливки (от 0 до 1) для многоугольника и круга'
      }
    }
  }
}
