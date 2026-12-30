import { computed, mergeProps, type Ref } from 'vue'
import {
  type ConstrBind,
  type ConstrEmit,
  type ConstrItems,
  type DesignComp,
  DesignLogicAbstract,
  type DesignName,
  isString,
  type ListRecord
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { FieldAttributesInclude } from '../../classes/Field/FieldAttributesInclude'
import { FieldChangeInclude } from '../../classes/Field/FieldChangeInclude'
import { FieldCodeInclude } from '../../classes/Field/FieldCodeInclude'
import { FieldElementInclude } from '../../classes/Field/FieldElementInclude'
import { FieldFormInclude } from '../../classes/Field/FieldFormInclude'
import { FieldInputModeInclude } from '../../classes/Field/FieldInputModeInclude'
import { FieldValidationInclude } from '../../classes/Field/FieldValidationInclude'
import { FieldValueInclude } from '../../classes/Field/FieldValueInclude'
import { TextInclude } from '../../classes/TextInclude'
import { FieldInclude, type FieldPropsBasic } from '../Field'
import { MenuInclude, type MenuProps } from '../Menu'

import { InputPlaceEvent } from './InputPlaceEvent'
import { InputPlaceQuery } from './InputPlaceQuery'
import { InputPlaceService } from './InputPlaceService'
import { InputPlaceState } from './InputPlaceState'

import type { AriaList } from '../../types/ariaTypes'
import type { InputPlaceValue } from './basicTypes'
import type { InputPlaceProps, InputPlacePropsBasic } from './props'
import type {
  InputPlaceComponents,
  InputPlaceEmits,
  InputPlaceExpose,
  InputPlaceSlots
} from './types'

/**
 * InputPlace dependency constructors type.
 *
 * Тип конструкторов зависимостей InputPlace.
 */
export type InputPlaceConstructors = {
  /** Field attributes constructor / Конструктор атрибутов поля */
  attributes: typeof FieldAttributesInclude
  /** Field change tracker constructor / Конструктор отслеживания изменений поля */
  change: typeof FieldChangeInclude
  /** Field validation code constructor / Конструктор кодов валидации поля */
  code: typeof FieldCodeInclude
  /** Field DOM element helper constructor / Конструктор помощника DOM-элемента поля */
  elementItem: typeof FieldElementInclude
  /** Enriched place field event controller constructor / Конструктор контроллера событий поля места */
  event: typeof InputPlaceEvent
  /** Field include adapter constructor / Конструктор адаптера поля Field */
  field: typeof FieldInclude
  /** Field form integration constructor / Конструктор интеграции с формой */
  form: typeof FieldFormInclude
  /** Field input mode helper constructor / Конструктор режима ввода поля */
  inputMode: typeof FieldInputModeInclude
  /** Menu dropdown adapter constructor / Конструктор адаптера выпадающего меню */
  menu: typeof MenuInclude
  /** Autocomplete query and selection manager constructor / Конструктор менеджера автодополнения и выбора */
  query: typeof InputPlaceQuery
  /** Map places service adapter constructor / Конструктор адаптера сервиса мест */
  service: typeof InputPlaceService
  /** Place value and dual-model state coordinator constructor / Конструктор координатора состояния и двойного v-model */
  state: typeof InputPlaceState
  /** Localized text resolver constructor / Конструктор локализованных текстов */
  text: typeof TextInclude
  /** Field validation controller constructor / Конструктор контроллера валидации поля */
  validation: typeof FieldValidationInclude
  /** Field value controller constructor / Конструктор контроллера значения поля */
  value: typeof FieldValueInclude<InputPlaceValue>
}

/**
 * Master orchestrator class for the unified place selection input (`InputPlace`).
 * Supports selecting countries, regions, cities, districts, streets, addresses, or POIs
 * with hidden server query prefixes, map places service autocomplete, dual v-model modes
 * (`string` / `object`), named `v-model:place` & `v-model:coordinates`, and enriched events.
 *
 * Главный класс-оркестратор единого поля выбора географических сущностей (`InputPlace`).
 * Поддерживает выбор стран, областей, городов, районов, улиц, адресов и POI
 * со скрытыми префиксами серверного запроса, автодополнением через сервис карт,
 * двумя режимами v-model (`string` / `object`), `v-model:place` / `v-model:coordinates`
 * и расширенными событиями с конкретным значением и полным объектом места.
 */
export class InputPlace<
  P extends InputPlacePropsBasic = InputPlaceProps,
  CONSTRUCTORS extends InputPlaceConstructors & Record<string, new (...parameters: never[]) => unknown> = InputPlaceConstructors,
  EMITS extends InputPlaceEmits = InputPlaceEmits
> extends DesignLogicAbstract<
    HTMLElement,
    InputPlaceComponents,
    EMITS,
    InputPlaceSlots,
    P,
    CONSTRUCTORS
  > {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<CONSTRUCTORS>

  /**
   * Constructor for InputPlace.
   *
   * Конструктор для InputPlace.
   * @param props component properties / свойства компонента
   * @param element input element ref / ссылка на элемент ввода
   * @param naming component naming helper / помощник именования компонента
   * @param components registered child components / зарегистрированные дочерние компоненты
   * @param slots component slots / слоты компонента
   * @param emits event emitter / эмиттер событий
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<P>,
    element: Ref<HTMLElement | undefined>,
    naming: DesignName,
    components?: DesignComp<InputPlaceComponents, P>,
    slots?: InputPlaceSlots,
    emits?: ConstrEmit<EMITS>,
    constructors?: Partial<CONSTRUCTORS>
  ) {
    super(
      props,
      element,
      naming,
      components,
      slots,
      emits,
      constructors
    )

    this.constructorItems = this.createConstructorItems()
    this.i('state')
    this.i('event')
    this.i('validation')
    this.callInstance('form', item => item)
  }

  /** Reactive Menu list derived from current autocomplete suggestions / Реактивный список Menu из текущих подсказок автодополнения */
  readonly menuList = computed<ListRecord>(() => {
    const query = this.i('query')
    const items = this.i('service').toMenuList(query.suggestions.value)

    if (
      items.length === 0
      && query.hasSearched.value
      && !query.isBusy()
      && this.props.textNotFound !== ''
    ) {
      return [
        {
          index: '__not_found__',
          label: this.i('text').notFound ?? 'Nothing found',
          disabled: true,
          value: '__not_found__'
        }
      ]
    }

    return items
  })

  /**
   * Combobox ARIA attributes for the native text input element.
   *
   * ARIA-атрибуты combobox для нативного элемента ввода.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    const isOpen = this.i('query').isMenuOpen()
    const menuId = isOpen ? this.i('menu').getElement()?.getId?.() : undefined

    return {
      ...AriaStaticInclude.role('combobox'),
      ...AriaStaticInclude.autocomplete('list'),
      ...AriaStaticInclude.haspopup('listbox'),
      ...AriaStaticInclude.expanded(isOpen),
      ...AriaStaticInclude.controls(menuId)
    }
  }

  /**
   * Native input element bindings and event listeners.
   *
   * Привязки нативного элемента ввода и обработчики событий.
   * @returns input bindings / привязки элемента ввода
   */
  get binds(): ConstrBind {
    const query = this.i('query')
    const state = this.i('state')

    return mergeProps(
      this.i('attributes').listForInput,
      this.aria,
      {
        'value': state.displayText.value,
        'data-menu-control': '1',
        'onFocus': query.onFocus,
        'onBlur': query.onBlur,
        'onInput': query.onInput,
        'onChange': query.onChange,
        'onKeydown': query.onKeydown,
        'onCompositionstart': query.onCompositionstart,
        'onCompositionend': query.onCompositionend
      }
    )
  }

  /**
   * Public exposed API returned by `InputPlaceDesign.initExpose()`.
   *
   * Публичный экспортируемый API, возвращаемый `InputPlaceDesign.initExpose()`.
   * @returns exposed object / экспортируемый объект
   */
  get expose(): InputPlaceExpose {
    const query = this.i('query')
    const state = this.i('state')

    return {
      ...this.i('value').expose(),
      ...this.i('validation').expose(),
      ...this.i('elementItem').expose(),
      setValue: (nextValue: InputPlaceValue) => {
        if (InputPlaceService.isPlaceData(nextValue)) {
          const selection = state.applySelectedPlace(nextValue)
          const modelValue = state.getModelValue(selection.value, selection.data)

          if (modelValue === undefined) {
            this.i('value').clear()
          } else {
            this.i('value').set(modelValue)
          }

          return
        }

        if (isString(nextValue)) {
          const modelValue = state.applyUserText(nextValue)

          if (modelValue === undefined) {
            this.i('value').clear()
          } else {
            this.i('value').set(modelValue)
          }

          return
        }

        state.clear()

        if (state.isObjectMode()) {
          this.i('value').clear()
        } else {
          this.i('value').set('')
        }
      },
      clear: () => query.onClear(),
      placeModel: state.selectedPlace,
      placeData: state.selectedData,
      coordinates: state.selectedCoordinates,
      suggestions: query.suggestions,
      loading: query.loading,
      getPlace: () => state.selectedPlace.value,
      getPlaceData: () => state.selectedData.value,
      getServerQuery: (input?: string) => this.i('service').buildServerQuery(input ?? state.displayText.value),
      search: (input?: string) => query.search(input)
    } as InputPlaceExpose
  }

  /**
   * Resolves default placeholder text based on configured `placeType`.
   *
   * Определяет текст плейсхолдера по умолчанию на основе заданного `placeType`.
   * @returns placeholder string / строка плейсхолдера
   */
  protected getDefaultPlaceholder(): string | undefined {
    return this.props.placeholder ?? this.i('text').selectPlace
  }

  /**
   * Builds extra props forwarded to the embedded Field component.
   *
   * Формирует дополнительные свойства, передаваемые во встроенный компонент Field.
   * @returns extra Field properties / дополнительные свойства Field
   */
  protected getFieldExtra(): Partial<ConstrBind<FieldPropsBasic>> {
    return {
      loading: this.props.loading || this.i('query').isBusy(),
      maxlength: this.props.maxlength
    }
  }

  /**
   * Returns a FieldValueInclude adapter reflecting visible display text for Field UI states
   * (`isValue`, `cancelShow`, `counter`, floating label).
   *
   * Возвращает адаптер FieldValueInclude, отражающий видимый текст для UI-состояний Field
   * (`isValue`, `cancelShow`, `counter`, плавающая подпись).
   * @returns field value controller / контроллер значения поля
   */
  protected getFieldValue(): FieldValueInclude<InputPlaceValue> {
    const value = this.i('value')
    const displayText = this.i('state').displayText.value
    const isFilledText = displayText.length > 0

    return Object.create(value, {
      item: { value: { value: displayText }, enumerable: true },
      boolean: { value: isFilledText, enumerable: true },
      length: { value: displayText.length, enumerable: true },
      is: { value: () => isFilledText || Boolean(this.getDefaultPlaceholder()), enumerable: true },
      isValue: { value: () => isFilledText, enumerable: true }
    }) as FieldValueInclude<InputPlaceValue>
  }

  /**
   * Builds the InputPlace dependency configuration map for subclass extensibility.
   *
   * Собирает карту конфигурации зависимостей InputPlace с возможностью расширения в наследниках.
   * @returns InputPlace dependency map / карта зависимостей InputPlace
   */
  protected getInputPlaceItems(): {
    [K in keyof InputPlaceConstructors]: {
      [Property in keyof ConstrItems<InputPlaceConstructors>[K]]: ConstrItems<InputPlaceConstructors>[K][Property]
    }
  } {
    return {
      attributes: {
        item: FieldAttributesInclude,
        parameters: () => [
          () => ({
            ...this.props,
            placeholder: this.getDefaultPlaceholder()
          }),
          undefined,
          undefined,
          () => this.i('inputMode'),
          this.props.type ?? 'text'
        ]
      },
      change: {
        item: FieldChangeInclude,
        parameters: () => [this.props]
      },
      code: {
        item: FieldCodeInclude,
        parameters: () => [this.props]
      },
      elementItem: {
        item: FieldElementInclude,
        parameters: () => [
          this.props,
          this.element
        ]
      },
      event: {
        item: InputPlaceEvent,
        parameters: () => [
          this.props,
          () => this.i('change'),
          () => this.i('query'),
          () => this.i('service'),
          () => this.i('state'),
          () => this.i('value'),
          () => this.i('validation'),
          this.emits as ConstrEmit<InputPlaceEmits> | undefined,
          () => this.callInstance('form', item => item)
        ]
      },
      field: {
        item: FieldInclude,
        parameters: () => [
          this.props,
          this.naming,
          this.components,
          () => this.getFieldExtra(),
          undefined,
          () => this.getFieldValue(),
          () => this.i('event')
        ]
      },
      form: {
        item: FieldFormInclude,
        canCreate: () => FieldFormInclude.is(this.props),
        parameters: () => [
          this.props,
          () => this.i('value'),
          () => this.i('validation'),
          undefined,
          () => this.i('elementItem').focus()
        ]
      },
      inputMode: {
        item: FieldInputModeInclude,
        parameters: () => [this.props]
      },
      menu: {
        item: MenuInclude,
        parameters: () => [
          this.props,
          this.naming,
          this.components,
          () => this.getMenuExtra()
        ]
      },
      query: {
        item: InputPlaceQuery,
        parameters: () => [
          this.props,
          () => this.i('event'),
          () => this.i('menu'),
          () => this.i('service'),
          () => this.i('state'),
          () => this.i('value'),
          this.emits as ConstrEmit<InputPlaceEmits> | undefined
        ]
      },
      service: {
        item: InputPlaceService,
        parameters: () => [this.props]
      },
      state: {
        item: InputPlaceState,
        parameters: () => [
          this.props,
          () => this.i('service'),
          this.emits as ConstrEmit<InputPlaceEmits> | undefined
        ]
      },
      text: {
        item: TextInclude,
        parameters: () => [this.props]
      },
      validation: {
        item: FieldValidationInclude,
        parameters: () => [
          this.props,
          () => this.i('attributes'),
          () => this.i('value'),
          () => this.i('change'),
          () => this.i('code'),
          undefined,
          this.isMounted
        ]
      },
      value: {
        item: FieldValueInclude<InputPlaceValue>,
        parameters: () => [
          this.props,
          () => this.i('elementItem'),
          undefined,
          false,
          false,
          false
        ]
      }
    }
  }

  /**
   * Builds extra props forwarded to the embedded Menu dropdown component.
   *
   * Формирует дополнительные свойства, передаваемые во встроенный компонент Menu.
   * @returns extra Menu properties / дополнительные свойства Menu
   */
  protected getMenuExtra(): Partial<ConstrBind<MenuProps>> {
    const query = this.i('query')
    const list = this.menuList.value

    return {
      list,
      highlight: this.i('state').displayText.value,
      disabled: Boolean(this.props.disabled || this.props.readonly),
      showSearch: false,
      filterMode: false,
      autoClose: true,
      tag: 'button',
      roleList: 'listbox',
      roleItem: 'option',
      windowAttrs: {
        ...this.props.menuAttrs?.windowAttrs,
        widthMatch: true,
        autoTabIndex: false,
        hide: list.length === 0 && !query.isBusy()
      },
      onClickLite: query.onMenuSelect
    }
  }

  /**
   * Creates the complete dependency configuration map for the orchestrator.
   *
   * Создаёт полную карту конфигурации зависимостей для оркестратора.
   * @returns complete dependency map / полная карта зависимостей
   */
  protected createConstructorItems(): ConstrItems<CONSTRUCTORS> {
    return this.getInputPlaceItems() as unknown as ConstrItems<CONSTRUCTORS>
  }
}
