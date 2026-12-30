import { computed, type Ref } from 'vue'
import {
  type ConstrBind,
  type ConstrEmit,
  type ConstrItems,
  type DesignComponents,
  DesignLogicAbstract,
  type DesignName,
  isString,
  type ListRecord
} from '@dxtmisha/functional'
import type { MapType } from '@dxtmisha/maps'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { MapContextInclude } from '../../classes/Map/MapContextInclude'
import { ModelInclude } from '../../classes/ModelInclude'
import { TextInclude } from '../../classes/TextInclude'

import type { AriaList } from '../../types/ariaTypes'
import type { EventClickValue } from '../../types/eventClickTypes'
import type { MapControlMapTypeOption } from './basicTypes'
import type { MapControlMapTypePropsBasic } from './props'
import type {
  MapControlMapTypeComponents,
  MapControlMapTypeEmits,
  MapControlMapTypeExpose,
  MapControlMapTypeSlots
} from './types'

/** Default ordered list of supported base map layers / Стандартный список типов базовых слоёв карты */
const DEFAULT_MAP_TYPES: readonly MapType[] = ['roadmap', 'satellite', 'hybrid', 'terrain']

/**
 * MapControlMapType dependency constructors type.
 *
 * Тип конструкторов зависимостей MapControlMapType.
 */
export type MapControlMapTypeConstructors = {
  /** Shared map context resolver constructor / Конструктор резолвера контекста карты */
  context: typeof MapContextInclude
  /** MapType v-model synchronization constructor / Конструктор синхронизации v-model:mapType */
  model: typeof ModelInclude<MapType>
  /** Localized text resolver constructor / Конструктор локализованных текстов */
  text: typeof TextInclude
}

/**
 * Logic orchestrator for custom map layer switcher controls (`MapControlMapType`).
 * Supports menu dropdown and inline toggle-button modes, syncing automatically with parent `Map`.
 *
 * Оркестратор логики пользовательского переключателя слоёв карты (`MapControlMapType`).
 * Поддерживает режимы выпадающего меню и группы кнопок с автоматической синхронизацией с родительским `Map`.
 */
export class MapControlMapType extends DesignLogicAbstract<
  HTMLDivElement,
  MapControlMapTypeComponents,
  MapControlMapTypeEmits,
  MapControlMapTypeSlots,
  MapControlMapTypePropsBasic,
  MapControlMapTypeConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<MapControlMapTypeConstructors> = {
    context: {
      item: MapContextInclude,
      parameters: () => [
        () => ({
          disabled: this.props.disabled,
          mapType: this.props.mapType ?? this.props.modelMapType
        })
      ]
    },
    model: {
      item: ModelInclude<MapType>,
      parameters: () => [
        'mapType',
        this.emits
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [
        this.props
      ]
    }
  }

  /**
   * Constructor for MapControlMapType.
   *
   * Конструктор для MapControlMapType.
   * @param props component properties / свойства компонента
   * @param element root element ref / ссылка на корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components registered child components / зарегистрированные дочерние компоненты
   * @param slots component slots / слоты компонента
   * @param emits event emitter / эмиттер событий
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<MapControlMapTypePropsBasic>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<MapControlMapTypeComponents, MapControlMapTypePropsBasic>,
    slots?: MapControlMapTypeSlots,
    emits?: ConstrEmit<MapControlMapTypeEmits>,
    constructors?: Partial<MapControlMapTypeConstructors>
  ) {
    super(props, element, naming, components, slots, emits, constructors)

    this.i('context')
  }

  /** Localized layer options ready for buttons or menu rendering / Локализованные варианты слоёв для рендеринга */
  readonly options = computed<MapControlMapTypeOption[]>(() => {
    const activeType = this.mapType
    const types = this.props.types && this.props.types.length > 0
      ? Array.from(new Set(this.props.types))
      : DEFAULT_MAP_TYPES

    return types.map(type => ({
      value: type,
      label: this.getLabel(type),
      selected: type === activeType
    }))
  })

  /** Menu-compatible list of map layer options / Список вариантов слоёв в формате Menu */
  readonly menuList = computed<ListRecord>(() => {
    return this.options.value.map(option => ({
      index: option.value,
      label: option.label,
      value: option.value
    }))
  })

  /**
   * Localized label of the active map layer type.
   *
   * Локализованная подпись текущего типа слоя.
   * @returns localized label / локализованная подпись
   */
  get activeLabel(): string {
    return this.getLabel(this.mapType)
  }

  /**
   * ARIA attributes for the layer switcher group.
   *
   * ARIA-атрибуты для группы переключения слоёв карты.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('group'),
      ...AriaStaticInclude.label(this.i('text').mapType),
      ...AriaStaticInclude.disabled(this.isDisabled())
    }
  }

  /**
   * Root element bindings.
   *
   * Привязки корневого элемента.
   * @returns root bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    return {
      ...this.aria
    }
  }

  /**
   * Public exposed imperative API.
   *
   * Публичный экспортируемый императивный API.
   * @returns exposed API / экспортируемый API
   */
  get expose(): MapControlMapTypeExpose {
    return {
      getMapType: () => this.mapType,
      setMapType: (mapType: MapType) => this.select(mapType)
    }
  }

  /**
   * Current active map layer type.
   *
   * Текущий активный тип слоя карты.
   * @returns active map type / активный тип слоя
   */
  get mapType(): MapType {
    return this.i('context').getMapType()
  }

  /**
   * Bindings for the menu trigger button.
   *
   * Привязки для кнопки-триггера выпадающего меню.
   * @returns trigger button bindings / привязки кнопки-триггера
   */
  get triggerButtonBinds(): ConstrBind {
    return {
      ...AriaStaticInclude.label(this.props.iconMapType ? this.i('text').mapType : undefined),
      type: 'button',
      icon: this.props.iconMapType,
      disabled: this.isDisabled()
    }
  }

  /**
   * Checks whether inline buttons presentation mode is active.
   *
   * Проверяет, активен ли режим отображения в виде ряда кнопок.
   * @returns true if buttons mode / true, если режим кнопок
   */
  isButtonsMode(): boolean {
    return this.props.mode === 'buttons' || !this.components?.is('menu')
  }

  /**
   * Checks whether control is disabled.
   *
   * Проверяет, отключён ли контрол.
   * @returns true if disabled / true, если отключён
   */
  isDisabled(): boolean {
    return this.i('context').isDisabled()
  }

  /**
   * Returns localized label for a given base map layer type.
   *
   * Возвращает локализованную подпись для указанного типа базового слоя карты.
   * @param mapType base map layer type / тип базового слоя карты
   * @returns localized label / локализованная подпись
   */
  getLabel(mapType: MapType): string {
    const text = this.i('text')

    switch (mapType) {
      case 'roadmap':
        return text.mapRoadmap ?? 'Map'
      case 'satellite':
        return text.mapSatellite ?? 'Satellite'
      case 'hybrid':
        return text.mapHybrid ?? 'Hybrid'
      case 'terrain':
        return text.mapTerrain ?? 'Terrain'
      default:
        return String(mapType)
    }
  }

  /**
   * Builds button bindings for an individual layer option in buttons mode.
   *
   * Формирует привязки кнопки для отдельного варианта слоя в режиме кнопок.
   * @param option layer option / вариант слоя
   * @returns button bindings / привязки кнопки
   */
  getOptionButtonBinds(option: MapControlMapTypeOption): ConstrBind {
    return {
      ...AriaStaticInclude.pressed(option.selected),
      type: 'button',
      selected: option.selected,
      disabled: this.isDisabled(),
      onClick: () => this.select(option.value)
    }
  }

  /**
   * Handles layer option selection from Menu dropdown.
   *
   * Обрабатывает выбор слоя из выпадающего меню Menu.
   * @param clickValue menu item click payload / данные клика по элементу меню
   */
  readonly onMenuSelect = (clickValue?: EventClickValue): void => {
    const rawValue = isString(clickValue?.value) ? clickValue.value : undefined

    if (
      rawValue === 'roadmap'
      || rawValue === 'satellite'
      || rawValue === 'hybrid'
      || rawValue === 'terrain'
    ) {
      this.select(rawValue)
    }
  }

  /**
   * Applies a selected map layer type to parent context and emits model/change events.
   *
   * Применяет выбранный тип слоя карты к родительскому контексту и эмитирует события модели/изменения.
   * @param mapType target base map layer type / целевой тип слоя карты
   */
  select(mapType: MapType): void {
    if (this.isDisabled()) {
      return
    }

    this.i('context').setMapType(mapType)
    this.i('model').emit(mapType)
    this.emits?.('change', mapType)
  }
}
