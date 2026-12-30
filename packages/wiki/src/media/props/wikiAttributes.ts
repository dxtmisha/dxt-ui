import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiAttributes object contains descriptions of all attribute properties
 *
 * Объект wikiAttributes содержит описание всех свойств атрибутов
 */
export const wikiAttributes: StorybookArgsToList = {
  badgeAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the Badge component',
        ru: 'Дополнительные атрибуты для компонента Badge'
      }
    },
    hide: true
  },
  buttonAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for button elements',
        ru: 'Дополнительные атрибуты для элементов кнопок'
      }
    },
    hide: true
  },
  buttonAutoplayAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the autoplay toggle button',
        ru: 'Дополнительные атрибуты для кнопки переключения автовоспроизведения'
      }
    },
    hide: true
  },
  buttonMenuAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the menu button component',
        ru: 'Дополнительные атрибуты для кнопки меню'
      }
    },
    hide: true
  },
  buttonMoreAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the show more button component',
        ru: 'Дополнительные атрибуты для кнопки "Показать еще"'
      }
    },
    hide: true
  },
  buttonMorePrevAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the show previous button component',
        ru: 'Дополнительные атрибуты для кнопки "Показать предыдущие"'
      }
    },
    hide: true
  },
  buttonNextAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the next navigation button',
        ru: 'Дополнительные атрибуты для кнопки навигации «Вперёд»'
      }
    },
    hide: true
  },
  buttonPreviousAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the previous navigation button',
        ru: 'Дополнительные атрибуты для кнопки навигации «Назад»'
      }
    },
    hide: true
  },
  buttonSecondaryAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for secondary button elements',
        ru: 'Дополнительные атрибуты для элементов вторичных кнопок'
      }
    },
    hide: true
  },
  carouselItemAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for CarouselItem elements',
        ru: 'Дополнительные атрибуты для элементов CarouselItem'
      }
    },
    hide: true
  },
  carouselPaginationAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the CarouselPagination component',
        ru: 'Дополнительные атрибуты для компонента CarouselPagination'
      }
    },
    hide: true
  },
  cellAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the Cell component',
        ru: 'Дополнительные атрибуты для компонента Cell'
      }
    },
    hide: true
  },
  chartAxisAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the ChartAxis component',
        ru: 'Дополнительные атрибуты для компонента ChartAxis'
      }
    },
    hide: true
  },
  chartGridAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the ChartGrid component',
        ru: 'Дополнительные атрибуты для компонента ChartGrid'
      }
    },
    hide: true
  },
  chartLegendAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the ChartLegend component',
        ru: 'Дополнительные атрибуты для компонента ChartLegend'
      }
    },
    hide: true
  },
  chartReferenceLineAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for ChartReferenceLine components',
        ru: 'Дополнительные атрибуты для компонентов ChartReferenceLine'
      }
    },
    hide: true
  },
  chartSeriesBarAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for ChartSeriesBar components',
        ru: 'Дополнительные атрибуты для компонентов ChartSeriesBar'
      }
    },
    hide: true
  },
  chartSeriesBoxplotAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for ChartSeriesBoxplot components',
        ru: 'Дополнительные атрибуты для компонентов ChartSeriesBoxplot'
      }
    },
    hide: true
  },
  chartSeriesCandlestickAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for ChartSeriesCandlestick components',
        ru: 'Дополнительные атрибуты для компонентов ChartSeriesCandlestick'
      }
    },
    hide: true
  },
  chartSeriesHeatmapAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for ChartSeriesHeatmap components',
        ru: 'Дополнительные атрибуты для компонентов ChartSeriesHeatmap'
      }
    },
    hide: true
  },
  chartSeriesLineAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for ChartSeriesLine components',
        ru: 'Дополнительные атрибуты для компонентов ChartSeriesLine'
      }
    },
    hide: true
  },
  chartSeriesLollipopAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for ChartSeriesLollipop components',
        ru: 'Дополнительные атрибуты для компонентов ChartSeriesLollipop'
      }
    },
    hide: true
  },
  chartSeriesRangeAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for ChartSeriesRange components',
        ru: 'Дополнительные атрибуты для компонентов ChartSeriesRange'
      }
    },
    hide: true
  },
  chartSeriesScatterAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for ChartSeriesScatter components',
        ru: 'Дополнительные атрибуты для компонентов ChartSeriesScatter'
      }
    },
    hide: true
  },
  chartSeriesWaterfallAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for ChartSeriesWaterfall components',
        ru: 'Дополнительные атрибуты для компонентов ChartSeriesWaterfall'
      }
    },
    hide: true
  },
  chartTooltipAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the ChartTooltip component',
        ru: 'Дополнительные атрибуты для компонента ChartTooltip'
      }
    },
    hide: true
  },
  checkboxAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the Checkbox component',
        ru: 'Дополнительные атрибуты для компонента Checkbox'
      }
    },
    hide: true
  },
  chipAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the Chip component',
        ru: 'Дополнительные атрибуты для компонента Chip'
      }
    },
    hide: true
  },
  collageBarAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the CollageBar component',
        ru: 'Дополнительные атрибуты для компонента CollageBar'
      }
    },
    hide: true
  },
  collageItemAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for each CollageItem component',
        ru: 'Дополнительные атрибуты для каждого компонента CollageItem'
      }
    },
    hide: true
  },
  cropAreaAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the CropArea component',
        ru: 'Дополнительные атрибуты для компонента CropArea'
      }
    },
    hide: true
  },
  dropzoneAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the Dropzone component',
        ru: 'Дополнительные атрибуты для компонента Dropzone'
      }
    },
    hide: true
  },
  fieldAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the Field component',
        ru: 'Дополнительные атрибуты для компонента Field'
      }
    },
    hide: true
  },
  fieldLabelAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the FieldLabel element',
        ru: 'Дополнительные атрибуты для элемента FieldLabel'
      }
    },
    hide: true
  },
  fieldMessageAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the FieldMessage element',
        ru: 'Дополнительные атрибуты для элемента FieldMessage'
      }
    },
    hide: true
  },
  headerAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the Header component',
        ru: 'Дополнительные атрибуты для компонента Header'
      }
    },
    hide: true
  },
  horizontalScrollAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the HorizontalScroll component',
        ru: 'Дополнительные атрибуты для компонента HorizontalScroll'
      }
    },
    hide: true
  },
  inputAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the native input element',
        ru: 'Дополнительные атрибуты для нативного элемента input'
      }
    },
    hide: true
  },
  inputPhoneDialCodeAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the InputPhoneDialCode component',
        ru: 'Дополнительные атрибуты для компонента InputPhoneDialCode'
      }
    },
    hide: true
  },
  inputSearchAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the search input',
        ru: 'Дополнительные атрибуты для поля поиска'
      }
    },
    hide: true
  },
  imageAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the image element',
        ru: 'Дополнительные атрибуты для элемента изображения'
      }
    },
    hide: true
  },
  imageCropAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the ImageCrop component',
        ru: 'Дополнительные атрибуты для компонента ImageCrop'
      }
    },
    hide: true
  },
  itemAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the items',
        ru: 'Дополнительные атрибуты для элементов'
      }
    },
    hide: true
  },
  linksAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the AlertLinks container component',
        ru: 'Дополнительные атрибуты для компонента контейнера AlertLinks'
      }
    },
    hide: true
  },
  mapControlGeolocationAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the MapControlGeolocation component',
        ru: 'Дополнительные атрибуты для компонента MapControlGeolocation'
      }
    },
    hide: true
  },
  mapControlMapTypeAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the MapControlMapType component',
        ru: 'Дополнительные атрибуты для компонента MapControlMapType'
      }
    },
    hide: true
  },
  mapControlsAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the MapControls toolbar component',
        ru: 'Дополнительные атрибуты для панели MapControls'
      }
    },
    hide: true
  },
  mapControlScaleAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the MapControlScale component',
        ru: 'Дополнительные атрибуты для компонента MapControlScale'
      }
    },
    hide: true
  },
  mapControlZoomAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the MapControlZoom component',
        ru: 'Дополнительные атрибуты для компонента MapControlZoom'
      }
    },
    hide: true
  },
  menuAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the Menu root container',
        ru: 'Дополнительные атрибуты для корневого контейнера Menu'
      }
    },
    hide: true
  },
  menuCountryAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the MenuCountry component',
        ru: 'Дополнительные атрибуты для компонента MenuCountry'
      }
    },
    hide: true
  },
  motionAxisAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the MotionAxis component',
        ru: 'Дополнительные атрибуты для компонента MotionAxis'
      }
    },
    hide: true
  },
  motionFadeAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the MotionFade component',
        ru: 'Дополнительные атрибуты для компонента MotionFade'
      }
    },
    hide: true
  },
  motionTransformAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the MotionTransform component',
        ru: 'Дополнительные атрибуты для компонента MotionTransform'
      }
    },
    hide: true
  },
  navigationListAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the NavigationList component',
        ru: 'Дополнительные атрибуты для компонента NavigationList'
      }
    },
    hide: true
  },
  navigationRailAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the NavigationRail component',
        ru: 'Дополнительные атрибуты для компонента NavigationRail'
      }
    },
    hide: true
  },
  radioAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the Radio component',
        ru: 'Дополнительные атрибуты для компонента Radio'
      }
    },
    hide: true
  },
  scrollbarAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Sets attributes for the internal scrollbar',
        ru: 'Задает атрибуты встроенного скроллбара'
      }
    },
    hide: true
  },
  seriesAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes forwarded to all data-driven chart series components',
        ru: 'Дополнительные атрибуты, передаваемые всем сериям графика'
      }
    },
    hide: true
  },
  sliderAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the Slider component',
        ru: 'Дополнительные атрибуты для компонента Slider'
      }
    },
    hide: true
  },
  tabItemAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the TabItem component',
        ru: 'Дополнительные атрибуты для компонента TabItem'
      }
    },
    hide: true
  },
  tableItemAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the TableItem component',
        ru: 'Дополнительные атрибуты для компонента TableItem'
      }
    },
    hide: true
  },
  tableItemColumnAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for TableItem column components',
        ru: 'Дополнительные атрибуты для компонентов колонок TableItem'
      }
    },
    hide: true
  },
  tableRecordAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the TableRecord component',
        ru: 'Дополнительные атрибуты для компонента TableRecord'
      }
    },
    hide: true
  },
  tableRowAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for Table row components',
        ru: 'Дополнительные атрибуты для компонентов строк Table'
      }
    },
    hide: true
  },
  tabsNavigationAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the TabsNavigation component',
        ru: 'Дополнительные атрибуты для компонента TabsNavigation'
      }
    },
    hide: true
  },
  textareaAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the native textarea element',
        ru: 'Дополнительные атрибуты для нативного элемента textarea'
      }
    },
    hide: true
  },
  tooltipAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the Tooltip component',
        ru: 'Дополнительные атрибуты для компонента Tooltip'
      }
    },
    hide: true
  },
  windowAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes for the Window root container',
        ru: 'Дополнительные атрибуты для корневого контейнера Window'
      }
    },
    hide: true
  }
}
