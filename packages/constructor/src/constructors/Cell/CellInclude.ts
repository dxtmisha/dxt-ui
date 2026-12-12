import { mergeProps, type VNode } from 'vue'
import {
  type ConstrBind,
  type DesignComponents,
  type DesignName,
  getObjectNoUndefined,
  isFilled,
  isFunction,
  type RawSlots
} from '@dxtmisha/functional'

import { CaptionInclude } from '../../classes/CaptionInclude'
import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import { DescriptionInclude } from '../../classes/DescriptionInclude'
import { LabelInclude } from '../../classes/LabelInclude'
import { IconTrailingInclude } from '../Icon'

import type {
  ComponentIncludeExtra,
  ComponentIncludeProps
} from '../../types/componentInclude'
import type {
  CellComponentInclude,
  CellPropsInclude,
  CellSlotsInclude
} from './basicTypes'
import type { CellProps } from './props'
import type { CellExpose } from './types'

/** Slot names forwarded to Cell / Имена слотов, передаваемые в Cell */
const CELL_SLOTS = [
  'body',
  'caption',
  'description',
  'label',
  'trailing'
] as const

/**
 * Class providing configuration, conditional visibility, and slot-mapped rendering
 * for embedding the Cell component within parent layout constructors (e.g., Surface).
 *
 * Класс, обеспечивающий конфигурацию, условную видимость и рендеринг с сопоставлением слотов
 * для встраивания компонента Cell в родительские конструкторы макета (например, Surface).
 */
export class CellInclude extends ComponentIncludeAbstract<
  CellPropsInclude,
  CellProps,
  CellExpose,
  CellSlotsInclude
> {
  /**
   * Returns slots forwarded to Cell, excluding parent content slots.
   *
   * Возвращает слоты, передаваемые в Cell, исключая слоты содержимого родителя.
   * @param slots parent slots dictionary / объект слотов родителя
   * @returns cell slots object / объект слотов ячейки
   */
  static getCellSlots(slots?: CellSlotsInclude): CellSlotsInclude | undefined {
    if (!slots) {
      return undefined
    }

    const data: Record<string, unknown> = {}

    for (const name of CELL_SLOTS) {
      if (slots[name] !== undefined) {
        data[name] = slots[name]
      }
    }

    return data as CellSlotsInclude
  }

  /**
   * Checks whether cell content is present in properties or cell slots.
   *
   * Проверяет наличие содержимого ячейки в свойствах или слотах ячейки.
   * @param props input properties / входные свойства
   * @param slots optional cell slots / необязательные слоты ячейки
   * @returns true if cell should be displayed / true, если ячейка должна отображаться
   */
  static is(
    props?: CellPropsInclude,
    slots?: CellSlotsInclude
  ): boolean {
    return Boolean(
      LabelInclude.is(props, slots)
      || DescriptionInclude.is(props, slots)
      || CaptionInclude.is(props, slots)
      || IconTrailingInclude.is(props)
      || isFilled(props?.cellAttrs)
      || slots?.trailing
      || slots?.body
    )
  }

  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'cell'
  /** Name of the property for component attributes / Название свойства для атрибутов компонента */
  protected override readonly propsAttrsName = 'cellAttrs'

  /**
   * Constructor for initializing Cell inclusion with optional parent slots.
   *
   * Конструктор для инициализации включения Cell с опциональными слотами родителя.
   * @param props input properties / входные свойства
   * @param naming component naming helper / помощник именования компонента
   * @param components design components registry / реестр дизайн-компонентов
   * @param extra additional properties or attributes / дополнительные свойства или атрибуты
   * @param slots slots dictionary forwarded to Cell / объект слотов, передаваемых в Cell
   * @param index unique index key for rendering / уникальный ключ индекса для рендеринга
   */
  constructor(
    props: ComponentIncludeProps<CellPropsInclude>,
    naming: DesignName,
    components?: DesignComponents<CellComponentInclude, CellPropsInclude>,
    extra?: ComponentIncludeExtra<CellProps>,
    protected readonly slots?: CellSlotsInclude,
    index?: string
  ) {
    super(
      props,
      naming,
      components,
      extra,
      index
    )
  }

  /**
   * Checks whether cell should be displayed, considering both properties and parent slots.
   *
   * Проверяет, нужно ли отображать ячейку, учитывая как свойства, так и слоты родителя.
   * @returns visibility status / статус видимости
   */
  override get is(): boolean {
    return CellInclude.is(this.getProps(), CellInclude.getCellSlots(this.slots))
  }

  /**
   * Renders the included Cell component, remapping parent `label` slot to `default`.
   *
   * Рендерит включённый компонент Cell, перенаправляя родительский слот `label` в `default`.
   * @param slotsChildren sub-component slots, falling back to constructor slots / слоты субкомпонента с откатом к слотам конструктора
   * @param attrs additional override attributes / дополнительные переопределяющие атрибуты
   * @param isShow function returning visibility state / функция, возвращающая состояние видимости
   * @param index unique rendering key / уникальный ключ рендеринга
   * @returns array of VNodes / массив VNode
   */
  override readonly render = (
    slotsChildren?: CellSlotsInclude,
    attrs?: Partial<ConstrBind<CellProps>>,
    isShow?: () => boolean,
    index?: string
  ): VNode[] => {
    const children: RawSlots = {}
    const slots = CellInclude.getCellSlots(slotsChildren ?? this.slots)

    if (slots) {
      for (const name of CELL_SLOTS) {
        if (isFunction(slots[name])) {
          const targetSlot = name === 'label' ? 'default' : name
          children[targetSlot] = slots[name]
        }
      }
    }

    return this.initRender(
      children as CellSlotsInclude,
      attrs,
      isShow,
      index
    )
  }

  /**
   * Combines input attributes with internal cell bindings without overwriting defined `cellAttrs` values with `undefined`.
   *
   * Объединяет входные атрибуты со внутренними привязками ячейки без перезаписи заданных значений `cellAttrs` на `undefined`.
   * @returns resolved cell bindings / разрешённые привязки ячейки
   */
  protected override toBinds(): Partial<ConstrBind<CellProps>> {
    const props = this.getProps()
    const superBinds = super.toBinds()

    return mergeProps(
      superBinds,
      getObjectNoUndefined({
        label: props.label,
        labelId: props.labelId ?? (superBinds.labelId as string | undefined),

        description: props.description,
        descriptionId: props.descriptionId ?? (superBinds.descriptionId as string | undefined),

        caption: props.caption,
        captionDecorative: props.captionDecorative,

        icon: props.icon,
        selected: props.selected,
        iconTurn: props.iconTurn,
        iconHide: props.iconHide,
        iconDir: props.iconDir,
        iconPalette: props.iconPalette,
        iconAttrs: props.iconAttrs,

        iconTrailing: props.iconTrailing,
        iconTrailingTurnOnly: props.iconTrailingTurnOnly,
        iconTrailingDirOnly: props.iconTrailingDirOnly,
        iconTrailingPalette: props.iconTrailingPalette
      })
    ) as Partial<ConstrBind<CellProps>>
  }
}
