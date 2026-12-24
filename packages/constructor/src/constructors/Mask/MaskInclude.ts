import { computed, mergeProps, watch } from 'vue'
import {
  type ConstrBind,
  type DesignComponents,
  type DesignName,
  executeFunctionRef,
  getBind,
  getObjectNoUndefined,
  type RefOrNormalOrFunction
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import type { FieldTypeInclude } from '../../classes/Field/FieldTypeInclude'
import type { FieldValueInclude } from '../../classes/Field/FieldValueInclude'

import type { ComponentIncludeExtra, ComponentIncludeProps } from '../../types/componentInclude'
import type { MaskComponentInclude, MaskPropsInclude } from './basicTypes'
import type { MaskProps } from './props'

/** Field types that automatically enable mask input / Типы полей, автоматически включающие маску ввода */
const MASK_AUTO_TYPES = /* #__PURE__ */ new Set<string>([
  'number',
  'number-format',
  'currency',
  'datetime',
  'date',
  'year-month',
  'time',
  'hour-minute'
])

/**
 * Mask management class.
 *
 * Класс управления маской.
 */
export class MaskInclude<
  Props extends MaskPropsInclude = MaskPropsInclude,
  PropsExtra extends MaskProps = MaskProps
> extends ComponentIncludeAbstract<Props, PropsExtra> {
  /** Disables automatic element ref binding for the included mask / Отключает автоматическую привязку ссылки на элемент для встроенной маски */
  protected readonly hasInitElement: boolean = false

  /** Included component key name / Имя ключа встроенного компонента */
  protected readonly name = 'mask'
  /** Property name holding extra mask attributes / Имя свойства с дополнительными атрибутами маски */
  protected readonly propsAttrsName = 'maskAttrs'

  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param naming component naming helper / помощник именования компонента
   * @param components object for working with components / объект для работы с компонентами
   * @param extra additional parameter or property name / дополнительный параметр или имя свойства
   * @param index index identifier / идентификатор индекса
   * @param value function returning object for working with values / функция, возвращающая объект для работы со значениями
   * @param valueDefault default value / значение по умолчанию
   * @param type function returning object for working with the input type / функция, возвращающая объект для работы с типом ввода
   */
  constructor(
    props: ComponentIncludeProps<Props>,
    naming: DesignName,
    components?: DesignComponents<MaskComponentInclude, Props>,
    extra?: ComponentIncludeExtra<PropsExtra>,
    index?: string,
    protected readonly value?: () => FieldValueInclude,
    protected readonly valueDefault: RefOrNormalOrFunction<string | number> = '',
    protected readonly type?: () => FieldTypeInclude
  ) {
    super(props, naming, components, extra, index)
  }

  /** Reactive flag indicating whether the mask is active / Реактивный флаг, указывающий, активна ли маска */
  readonly active = computed<boolean>(() => {
    const props = this.getProps()
    const type = this.type?.().item

    return props.maskNone !== true
      && Boolean(
        props.mask
        || (
          type
          && MASK_AUTO_TYPES.has(type)
        )
      )
  })

  /**
   * Checks if the mask is active.
   *
   * Проверяет, активна ли маска.
   * @returns true if mask is active / true, если маска активна
   */
  override get is(): boolean {
    return this.active.value
  }

  /**
   * Sets up reactive watchers after component mounting.
   *
   * Настраивает реактивные наблюдатели после монтирования компонента.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()

    const value = this.value
    if (value) {
      this.registerWatch(
        watch(
          this.active,
          (active) => {
            if (!active) {
              value().setFull(true)
            }
          }
        )
      )
    }
  }

  /**
   * Resolves and returns design properties specifically bound for the mask.
   *
   * Разрешает и возвращает свойства дизайна, привязанные именно к маске.
   * @returns resolved mask properties / разрешенные свойства маски
   */
  protected override getExtra(): PropsExtra {
    return getBind(
      this.getProps().mask,
      super.getExtra(),
      'mask',
      true
    ) as PropsExtra
  }

  /**
   * Combines input attributes with internal component bindings.
   *
   * Объединяет входные атрибуты со внутренними привязками компонента.
   * @returns combined mask component bindings / объединённые привязки компонента маски
   */
  protected override toBinds(): Partial<ConstrBind<PropsExtra>> {
    const props = this.getProps()
    const valueDefault = executeFunctionRef(this.valueDefault)
    const fieldType = this.type?.().item
    const maskType = fieldType && MASK_AUTO_TYPES.has(fieldType)
      ? fieldType
      : undefined

    return mergeProps(
      getObjectNoUndefined({
        type: maskType,
        visible: props.maskVisible
      }),
      super.toBinds(),
      getObjectNoUndefined({
        name: props.name,
        valueDefault: valueDefault === '' ? undefined : valueDefault,
        currency: props.currency,
        currencyHide: props.currencyHide,
        fraction: props.fraction,
        fullOnly: props.fullOnly,
        language: props.language,
        value: props.modelValue ?? props.value
      })
    ) as Partial<ConstrBind<PropsExtra>>
  }
}
