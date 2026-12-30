import { computed, ref } from 'vue'
import type {
  ConstrBind,
  ConstrEmit,
  ConstrItems
} from '@dxtmisha/functional'

import type { FieldPropsBasic } from '../Field'
import { InputPlace, type InputPlaceConstructors } from '../InputPlace'
import { InputAddressGeolocation } from './InputAddressGeolocation'

import type { InputAddressProps, InputAddressPropsBasic } from './props'
import type { InputAddressEmits, InputAddressExpose } from './types'

/**
 * InputAddress dependency constructors type.
 *
 * Тип конструкторов зависимостей InputAddress.
 */
export type InputAddressConstructors = InputPlaceConstructors & {
  /** Address geolocation helper constructor / Конструктор помощника геолокации адреса */
  geolocation: typeof InputAddressGeolocation
}

/**
 * InputAddress orchestrator class extending InputPlace for full street address input
 * with hidden context prefixes, map autocomplete, dual v-model, and optional geolocation trigger.
 *
 * Класс-оркестратор InputAddress, расширяющий InputPlace для ввода полного адреса
 * со скрытыми префиксами контекста, автодополнением через карты, двойным v-model и опциональной геолокацией.
 */
export class InputAddress<
  P extends InputAddressPropsBasic = InputAddressProps,
  CONSTRUCTORS extends InputAddressConstructors & Record<string, new (...parameters: never[]) => unknown> = InputAddressConstructors,
  EMITS extends InputAddressEmits = InputAddressEmits
> extends InputPlace<P, CONSTRUCTORS, EMITS> {
  /** Reactive marker tracking imperative geolocation instantiation / Реактивный маркер императивной инициализации геолокации */
  protected readonly geolocationReady = ref<boolean>(false)

  /** Reactive locating state avoiding eager geolocation allocation / Реактивное состояние геолокации без преждевременного создания экземпляра */
  readonly locating = computed<boolean>(() => {
    void this.geolocationReady.value
    return this.callInstanceBoolean('geolocation', item => item.loading.value)
  })

  /**
   * Public exposed API extending InputPlaceExpose with geolocation controls.
   *
   * Публичный экспортируемый API, расширяющий InputPlaceExpose методами геолокации.
   * @returns exposed object / экспортируемый объект
   */
  override get expose(): InputAddressExpose {
    return {
      ...super.expose,
      locating: this.locating,
      locate: () => {
        const geolocation = this.i('geolocation')

        if (!geolocation) {
          return Promise.resolve(undefined)
        }

        this.geolocationReady.value = true
        return geolocation.locate()
      }
    }
  }

  /**
   * Resolves default placeholder text for address input.
   *
   * Определяет текст плейсхолдера по умолчанию для поля ввода адреса.
   * @returns placeholder string / строка плейсхолдера
   */
  protected override getDefaultPlaceholder(): string | undefined {
    return this.props.placeholder ?? this.i('text').enterAddress
  }

  /**
   * Extends Field extra props with geolocation loading state.
   *
   * Дополняет свойства Field состоянием загрузки геолокации.
   * @returns extra Field properties / дополнительные свойства Field
   */
  protected override getFieldExtra(): Partial<ConstrBind<FieldPropsBasic>> {
    const baseExtra = super.getFieldExtra()

    return {
      ...baseExtra,
      loading: baseExtra.loading || this.locating.value
    }
  }

  /**
   * Builds the InputAddress dependency map extending InputPlace with geolocation helper.
   *
   * Собирает карту зависимостей InputAddress, дополняя InputPlace помощником геолокации.
   * @returns InputAddress dependency map / карта зависимостей InputAddress
   */
  protected getInputAddressItems(): {
    [K in keyof InputAddressConstructors]: {
      [Property in keyof ConstrItems<InputAddressConstructors>[K]]: ConstrItems<InputAddressConstructors>[K][Property]
    }
  } {
    return {
      ...this.getInputPlaceItems(),
      geolocation: {
        item: InputAddressGeolocation,
        canCreate: () => InputAddressGeolocation.is(this.props),
        parameters: () => [
          this.props,
          () => this.i('event'),
          () => this.i('query'),
          () => this.i('service'),
          () => this.i('text'),
          this.emits as ConstrEmit<InputAddressEmits> | undefined
        ]
      }
    }
  }

  /**
   * Creates the complete dependency configuration map for the orchestrator.
   *
   * Создаёт полную карту конфигурации зависимостей для оркестратора.
   * @returns complete dependency map / полная карта зависимостей
   */
  protected override createConstructorItems(): ConstrItems<CONSTRUCTORS> {
    return this.getInputAddressItems() as unknown as ConstrItems<CONSTRUCTORS>
  }
}
