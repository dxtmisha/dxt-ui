import {
  type StorybookArgsToItem,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * Reusable Storybook prop templates shared across Chart* components.
 * Kept unscoped here and referenced under component-prefixed keys in wikiChart*.ts
 * so generic names like `data`, `direction`, or `paddingX` do not pollute global scope.
 *
 * Переиспользуемые шаблоны свойств Storybook для компонентов Chart*.
 * Хранятся здесь и подключаются с префиксом компонента в wikiChart*.ts,
 * чтобы общие имена вроде `data`, `direction` или `paddingX` не засоряли глобальную область.
 */
export const wikiChartInclude = {
  data: {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Chart data points or series list',
        ru: 'Точки данных графика или список серий'
      }
    },
    hide: true
  } satisfies StorybookArgsToItem,
  direction: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['x', 'y'],
      description: {
        en: 'Primary axis direction for chart orientation',
        ru: 'Основное направление оси для ориентации графика'
      }
    },
    hide: true
  } satisfies StorybookArgsToItem,
  focusIndex: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.status,
      type: 'number',
      description: {
        en: 'Focused data point index override',
        ru: 'Переопределение индекса сфокусированной точки данных'
      }
    },
    hide: true
  } satisfies StorybookArgsToItem,
  gridLines: {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Custom grid lines and axis tick definitions',
        ru: 'Пользовательские линии сетки и подписи осей'
      }
    },
    hide: true
  } satisfies StorybookArgsToItem,
  gridVisibility: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['all', 'x', 'y', 'none'],
      description: {
        en: 'Visibility selector for X and Y grid lines',
        ru: 'Селектор видимости линий сетки по осям X и Y'
      }
    },
    hide: true
  } satisfies StorybookArgsToItem,
  labelVisibility: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['all', 'edge', 'start', 'end', 'none'],
      description: {
        en: 'Value label visibility mode',
        ru: 'Режим отображения подписей значений'
      }
    },
    hide: true
  } satisfies StorybookArgsToItem,
  lineStyle: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['solid', 'dashed', 'dotted'],
      description: {
        en: 'Line stroke pattern',
        ru: 'Стиль начертания линий'
      }
    },
    hide: true
  } satisfies StorybookArgsToItem,
  maxPoints: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      type: 'number',
      description: {
        en: 'Maximum number of points per series after lazy downsampling (LTTB / Min–Max / OHLC, enabled when >= 2)',
        ru: 'Максимальное число точек на серию после ленивого прореживания (LTTB / Min–Max / OHLC, активно при >= 2)'
      }
    },
    hide: true
  } satisfies StorybookArgsToItem,
  maxX: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: 'number',
      description: {
        en: 'Maximum value along the X axis',
        ru: 'Максимальное значение по оси X'
      }
    },
    hide: true
  } satisfies StorybookArgsToItem,
  maxY: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: 'number',
      description: {
        en: 'Maximum value along the Y axis',
        ru: 'Максимальное значение по оси Y'
      }
    },
    hide: true
  } satisfies StorybookArgsToItem,
  minX: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: 'number',
      description: {
        en: 'Minimum value along the X axis',
        ru: 'Минимальное значение по оси X'
      }
    },
    hide: true
  } satisfies StorybookArgsToItem,
  minY: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: 'number',
      description: {
        en: 'Minimum value along the Y axis',
        ru: 'Минимальное значение по оси Y'
      }
    },
    hide: true
  } satisfies StorybookArgsToItem,
  paddingTop: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Extra top padding percentage',
        ru: 'Дополнительный верхний отступ в процентах'
      }
    },
    hide: true
  } satisfies StorybookArgsToItem,
  paddingX: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Horizontal padding percentage on each side',
        ru: 'Горизонтальный отступ в процентах с каждой стороны'
      }
    },
    hide: true
  } satisfies StorybookArgsToItem,
  paddingY: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Vertical padding percentage',
        ru: 'Вертикальный отступ в процентах'
      }
    },
    hide: true
  } satisfies StorybookArgsToItem,
  pointVisibility: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['all', 'edge', 'start', 'end', 'none'],
      description: {
        en: 'Point marker visibility mode',
        ru: 'Режим отображения точек'
      }
    },
    hide: true
  } satisfies StorybookArgsToItem,
  resolution: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.technical,
      type: 'number',
      description: {
        en: 'Scaling resolution controlling SVG coordinate density',
        ru: 'Множитель разрешения, управляющий плотностью координат SVG'
      }
    },
    hide: true
  } satisfies StorybookArgsToItem,
  showBaseline: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Shows the bottom baseline border',
        ru: 'Показывать нижнюю базовую линию'
      }
    },
    hide: true
  } satisfies StorybookArgsToItem,
  stackedX: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enables cumulative stacking mode along the X axis',
        ru: 'Включает накопительный режим суммирования по оси X'
      }
    },
    hide: true
  } satisfies StorybookArgsToItem,
  stackedY: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enables cumulative stacking mode along the Y axis',
        ru: 'Включает накопительный режим суммирования по оси Y'
      }
    },
    hide: true
  } satisfies StorybookArgsToItem,
  tickCountX: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      type: 'number',
      description: {
        en: 'Number of auto-generated ticks along the X axis',
        ru: 'Количество автоматических делений по оси X'
      }
    },
    hide: true
  } satisfies StorybookArgsToItem,
  tickCountY: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      type: 'number',
      description: {
        en: 'Number of auto-generated ticks along the Y axis',
        ru: 'Количество автоматических делений по оси Y'
      }
    },
    hide: true
  } satisfies StorybookArgsToItem,
  tickRounding: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      type: 'number',
      description: {
        en: 'Rounding step for formatted axis tick values (default 0.1; 0 disables rounding)',
        ru: 'Шаг округления отформатированных подписей делений оси (по умолчанию 0.1; 0 отключает округление)'
      }
    },
    hide: true
  } satisfies StorybookArgsToItem
}
