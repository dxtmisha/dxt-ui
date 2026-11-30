/** Types for Storybook / Типы для Storybook */
export enum StorybookControl {
  /** Text input control / Контрол ввода текста */
  text = 'text',
  /** String input control / Контрол ввода строки */
  string = 'string',
  /** Number input control / Контрол ввода числа */
  number = 'number',
  /** Boolean checkbox control / Контрол чекбокса */
  boolean = 'boolean',
  /** Select dropdown control / Контрол выпадающего списка */
  select = 'select',
  /** Array input control / Контрол ввода массива */
  array = 'array',
  /** Object input control / Контрол ввода объекта */
  object = 'object'
}

/** Categories for Storybook controls / Категории для элементов управления Storybook */
export enum StorybookCategory {
  /** Actions category / Категория действий */
  actions = 'Actions',
  /** Adaptive design category / Категория адаптивного дизайна */
  adaptive = 'Adaptive',
  /** ARIA category / Категория ARIA */
  aria = 'ARIA',
  /** Arrow category / Категория стрелок */
  arrow = 'Arrow',
  /** Attributes category / Категория атрибутов */
  attributes = 'Attributes',
  /** Bars category / Категория баров */
  bars = 'Bars',
  /** Counter category / Категория счетчика */
  counter = 'Counter',
  /** Form category / Категория формы */
  form = 'Form',
  /** Hook category / Категория хуков */
  hook = 'Hook',
  /** Icon category / Категория иконок */
  icon = 'Icon',
  /** Information category / Категория информации */
  information = 'Information',
  /** Mask category / Категория маски */
  mask = 'Mask',
  /** Options category / Категория опций */
  option = 'Options',
  /** Search category / Категория поиска */
  search = 'Search',
  /** Sort category / Категория сортировки */
  sort = 'Sort',
  /** Status category / Категория статуса */
  status = 'Status',
  /** Styles category / Категория стилей */
  style = 'Styles',
  /** Technical category / Техническая категория */
  technical = 'Technical',
  /** Text category / Текстовая категория */
  text = 'Text',
  /** Values category / Категория значений */
  value = 'Values'
}

/** Type for Storybook controls / Типы для элементов управления Storybook */
export type StorybookArgsItemSummary = {
  /** Summary text / Краткое описание */
  summary: string
  /** Detailed description / Подробное описание */
  detail?: string
}

/** Type for Storybook arguments / Типы для аргументов Storybook */
export type StorybookArgsItem = {
  /** Control type for Storybook value / Тип водимого значения для Storybook */
  control?: StorybookControl | ({ type: StorybookControl } & Record<string, any>)

  /** Options for selection in Storybook / Опции для выбора в Storybook */
  options?: any[] | Record<string, any>

  /** Table with metadata for Storybook / Таблица с метаданными для Storybook */
  table?: {
    /** Category in Storybook table / Категория в таблице Storybook */
    category?: string
    /** Default value in Storybook table / Значение по умолчанию в таблице Storybook */
    defaultValue?: StorybookArgsItemSummary
    /** Type in Storybook table / Тип значения в таблице Storybook */
    type?: StorybookArgsItemSummary
  }

  /** Description for Storybook / Описание для Storybook */
  description?: string

  /** Whether the item is a demo item / Является ли элемент демонстрационным */
  isDemo?: boolean
  /** Demo data for the item / Демонстрационные данные для элемента */
  demo?: any
  /** Additional demo data for the item / Дополнительные демонстрационные данные для элемента */
  demoOptions?: Record<string, any>
  /** Hide demo / Скрыть демо */
  hide?: boolean
}

/** Record of Storybook arguments / Запись аргументов Storybook */
export type StorybookArgs = Record<string, StorybookArgsItem | undefined>

/** Record of Storybook argument values / Запись значений аргументов Storybook */
export type StorybookArgsValue = Record<string, any>

/** Function type for Storybook argument properties / Тип функции для свойств аргументов Storybook */
export type StorybookArgsProp = (
  /** Default value / Значение по умолчанию */
  defaultValue?: any,
  /** List of properties / Список свойств */
  props?: string[]
) => StorybookArgsItem

/** Record of Storybook argument property functions / Запись функций свойств аргументов Storybook */
export type StorybookArgsProps = Record<string, StorybookArgsProp>

/** Description of a component / Описание компонента */
export type StorybookArgsToDescription = string | Record<string, string>

/** MDX description of a component / MDX описание компонента */
export type StorybookArgsToDescriptionMdx = string | Record<string, string | any>

/** List of component features / Перечень возможностей компонента */
export type StorybookArgsToPossibilities = string[] | Record<string, string[]>

/** Options for a Storybook control by type / Настройки для элемента управления Storybook по типу */
export type StorybookArgsToOptionsByType = {
  /** Category for the Storybook table / Категория для таблицы Storybook */
  category?: StorybookCategory
  /** Control type / Тип контрола */
  type?: StorybookControl | string | string[]
  /** Default value / Значение по умолчанию */
  defaultValue?: string | number | boolean
  /** Value for the argument / Значение для аргумента */
  value?: any
  /** Description for the argument / Описание для аргумента */
  description?: StorybookArgsToDescription
  /** Options for select / Опции для выбора */
  options?: (string | number)[] | Record<string, string>
  /** Minimum value / Минимальное значение */
  min?: number
  /** Maximum value / Максимальное значение */
  max?: number
  /** Sorting order / Порядок сортировки */
  order?: number
}

/** A Storybook control with its options / Элемент управления Storybook с его настройками */
export type StorybookArgsToItem = {
  /** Type for Storybook value / Тип водимого значения для Storybook */
  type: StorybookControl
  /** Options for the control / Настройки для элемента управления */
  options: StorybookArgsToOptionsByType
  /** Whether the item is a demo item / Является ли элемент демонстрационным */
  isDemo?: boolean
  /** Demo data for the item / Демонстрационные данные для элемента */
  demo?: any
  /** Additional demo data for the item / Дополнительные демонстрационные данные для элемента */
  demoOptions?: Record<string, any>
  /** Hide demo / Скрыть демо */
  hide?: boolean
}

/** A list of Storybook controls / Список элементов управления Storybook */
export type StorybookArgsToList = Record<string, StorybookArgsToItem>

/** Represents a component property for Storybook / Представляет свойство компонента для Storybook */
export type StorybookProp = {
  /** Name of the property / Название свойства */
  name: string
  /** Type of the property / Тип свойства */
  type: string
  /** Options for selection in Storybook / Опции для выбора в Storybook */
  option?: (string | number)[]
}

/** A list of component properties for Storybook / Список свойств компонента для Storybook */
export type StorybookProps = StorybookProp[]

/** Represents a slot property for a component in Storybook / Представляет свойство слота для компонента в Storybook */
export type StorybookSlotProperty = {
  /** Name of the slot property / Название свойства слота */
  name: string
  /** Type of the slot property / Тип свойства слота */
  type: string
}

/** Represents a slot for a component in Storybook / Представляет слот для компонента в Storybook */
export type StorybookSlot = {
  /** Name of the slot / Название слота */
  name: string
  /** Description of the slot / Описание слота */
  description?: string
  /** Properties of the slot / Свойства слота */
  properties?: StorybookSlotProperty[]
}

/** A list of slots for a component in Storybook / Список слотов для компонента в Storybook */
export type StorybookSlots = StorybookSlot[]

/** Represents a story for a component in Storybook / Представляет историю для компонента в Storybook */
export type StorybookComponentsDescriptionStory = {
  /** Unique identifier for the story / Уникальный идентификатор истории */
  id: string
  /** Name of the story / Название истории */
  name: StorybookArgsToDescription
  /** Components used in the story / Компоненты, используемые в истории */
  components?: string[]
  /** Setup script for the story / Скрипт настройки для истории */
  setup?: string
  /** Template for the story / Шаблон для истории */
  template: string
  /**
   * Name of the component property to which the description belongs /
   * Название свойства компонента, которому принадлежит описание
   */
  propsName?: string | string[]
  /** Play function or test for the story / Play-функция или тест для истории */
  play?: string
  /** Test code for the story (alias for play) / Код теста для истории (синоним для play) */
  test?: string
}

/** Represents the description of a component for Storybook / Представляет описание компонента для Storybook */
export type StorybookComponentsDescriptionItem = {
  /** Name of the component / Название компонента */
  name: string
  /** Description of the component / Описание компонента */
  description: StorybookArgsToDescription
  /** Component features / Возможности компонента */
  possibilities?: StorybookArgsToPossibilities

  /** Example of rendering the component / Пример рендеринга компонента */
  render?: string
  /** Play function or test for the main story / Play-функция или тест для главной истории */
  play?: string
  /** Test code for the main story (alias for play) / Код теста для главной истории (синоним для play) */
  test?: string
  /** Additional information for import / Дополнительная информация для импорта */
  import?: string[]
  /** Additional examples of component usage / Дополнительные примеры использования компонента */
  stories?: StorybookComponentsDescriptionStory[]

  /** Documentation for the component / Документация для компонента */
  documentation?: {
    /** Import documentation / Документация импорта */
    import?: string
    /** Body documentation / Документация тела */
    body?: string
    /** Events documentation / Документация событий */
    events?: string
    /** Expose documentation / Документация экспозиции */
    expose?: string
    /** Slots documentation / Документация слотов */
    slots?: string
  }

  /** Prompts for AI documentation / Промпты для документации ИИ */
  ai?: {
    /** Components used in the AI render example / Компоненты, используемые в примере рендеринга ИИ */
    components?: string[]
    /** AI-generated render example / Пример рендеринга, сгенерированный ИИ */
    render?: string
    /** AI-generated import information / Информация об импорте, сгенерированная ИИ */
    import?: string[]
    /** AI-generated description / Описание, сгенерированное ИИ */
    description?: string
    /** Whether to hide AI documentation / Скрыть ли документацию ИИ */
    hide?: boolean
  }
}

/** A list of component descriptions for Storybook / Список описаний компонентов для Storybook */
export type StorybookComponentsDescription = StorybookComponentsDescriptionItem[]

/** MDX component item for Storybook / MDX элемент компонента для Storybook */
export type StorybookComponentsMdxItem = {
  /** Name of the component / Название компонента */
  name: string
  /** List of additional descriptions for component arguments / Список дополнительных описаний для аргументов компонента */
  descriptions?: Record<string, StorybookArgsToDescriptionMdx>
}

/** List of MDX components for Storybook / Список MDX компонентов для Storybook */
export type StorybookComponentsMdx = StorybookComponentsMdxItem[]
